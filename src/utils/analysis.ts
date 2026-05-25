import { ingredients } from '../data/ingredients';
import type { Depth, MixAnalysis, MixValues, Opacity, Risk, Temperature } from '../types';
import { calculateMixedColor, getPigmentTotal, getRelativeValue, getTotalAmount, getVehicleTotal } from './colorMixing';

const pigmentLoadPercent = (values: MixValues) => {
  const total = getTotalAmount(values);
  return total ? Math.round((getPigmentTotal(values) / total) * 100) : 0;
};

const weightedAverage = (values: MixValues, property: 'opacity' | 'darkness') => {
  const pigmentTotal = getPigmentTotal(values);
  if (!pigmentTotal) return 0;

  return ingredients
    .filter((ingredient) => ingredient.pigment)
    .reduce((sum, ingredient) => {
      return sum + values[ingredient.id] * (ingredient.properties[property] ?? 0);
    }, 0) / pigmentTotal;
};

export const calculateTemperature = (values: MixValues): Temperature => {
  const pigmentTotal = getPigmentTotal(values);
  if (!pigmentTotal) return 'Neutro';

  const warm = values.ci77491 * 0.95 + values.ci77492 * 0.85;
  const cool = values.ci77499 * 0.62 + values.ci77266 * 1.15;
  const balance = (warm - cool) / pigmentTotal;

  if (balance > 0.18) return 'Calido';
  if (balance < -0.12) return 'Frio';
  return 'Neutro';
};

export const calculateDepth = (values: MixValues): Depth => {
  const pigmentTotal = getPigmentTotal(values);
  if (!pigmentTotal) return 'Muy claro';

  const darkness = weightedAverage(values, 'darkness');
  const titaniumLift = getRelativeValue(values, 'ci77891') * 0.32;
  const carbonPush = getRelativeValue(values, 'ci77266') * 0.24;
  const vehicleLift = (getVehicleTotal(values) / Math.max(getTotalAmount(values), 1)) * 0.18;
  const score = darkness - titaniumLift + carbonPush - vehicleLift;

  if (score < 0.2) return 'Muy claro';
  if (score < 0.36) return 'Claro';
  if (score < 0.55) return 'Medio';
  if (score < 0.76) return 'Oscuro';
  return 'Muy oscuro';
};

export const calculateOpacity = (values: MixValues): Opacity => {
  const pigmentTotal = getPigmentTotal(values);
  if (!pigmentTotal) return 'Baja';

  const opacity = weightedAverage(values, 'opacity') + getRelativeValue(values, 'ci77891') * 0.38;
  const diluted = opacity - (getVehicleTotal(values) / Math.max(getTotalAmount(values), 1)) * 0.25;

  if (diluted < 0.42) return 'Baja';
  if (diluted < 0.72) return 'Media';
  return 'Alta';
};

export const calculateRisk = (values: MixValues): Risk => {
  const pigmentTotal = getPigmentTotal(values);
  if (!pigmentTotal) return 'Bajo';

  const blackLoad = values.ci77499 + values.ci77266 * 1.5;
  const titanium = values.ci77891;
  const vehicleRatio = getVehicleTotal(values) / Math.max(getTotalAmount(values), 1);
  const score = blackLoad / pigmentTotal + titanium / pigmentTotal * 0.28 + (vehicleRatio > 0.62 ? 0.18 : 0);

  if (score > 0.62) return 'Alto';
  if (score > 0.34) return 'Medio';
  return 'Bajo';
};

export const generateColorName = (values: MixValues): string => {
  if (!getPigmentTotal(values)) return 'Envase vacio';

  const temperature = calculateTemperature(values).toLowerCase();
  const depth = calculateDepth(values).toLowerCase();
  const titanium = getRelativeValue(values, 'ci77891');
  const yellow = getRelativeValue(values, 'ci77492');
  const black = getRelativeValue(values, 'ci77499') + getRelativeValue(values, 'ci77266');

  if (black > 0.58 && calculateDepth(values).includes('oscuro')) return `Negro ${temperature === 'frio' ? 'frio' : 'intenso'}`;
  if (titanium > 0.35 && yellow > 0.25) return `Beige ${temperature} opaco`;
  return `Marron ${temperature} ${depth}`;
};

export const generateTechnicalReading = (values: MixValues): string[] => {
  if (!getPigmentTotal(values)) {
    return ['Envase vacio: agrega pigmentos para comenzar una lectura visual de la mezcla.'];
  }

  const reading: string[] = [];
  const yellow = getRelativeValue(values, 'ci77492');
  const red = getRelativeValue(values, 'ci77491');
  const oxideBlack = getRelativeValue(values, 'ci77499');
  const carbonBlack = getRelativeValue(values, 'ci77266');
  const titanium = getRelativeValue(values, 'ci77891');
  const vehicleRatio = getVehicleTotal(values) / Math.max(getTotalAmount(values), 1);

  if (yellow > 0.24) reading.push('El amarillo ocre aporta calidez dorada, lectura beige y suaviza la sensacion de profundidad.');
  if (red > 0.2) reading.push('El oxido rojo calienta la mezcla y puede desplazarla hacia un marron rojizo o mas expresivo.');
  if (oxideBlack > 0.18) reading.push('El oxido negro aumenta profundidad y puede enfriar visualmente la lectura del marron.');
  if (carbonBlack > 0.08) reading.push('El Carbon Black tiene mucha fuerza visual: oscurece rapido e intensifica la sensacion fria.');
  if (titanium > 0.12) reading.push('El dioxido de titanio aclara la mezcla, aumenta opacidad y crea una lectura mas cubriente.');
  if (vehicleRatio > 0.34) reading.push('La presencia alta de vehiculos reduce la carga relativa de pigmento y se interpreta como mezcla mas fluida o diluida.');

  return reading.length
    ? reading
    : ['La mezcla se mantiene equilibrada: ningun componente domina claramente la lectura visual.'];
};

export const generateWarnings = (values: MixValues): string[] => {
  const warnings: string[] = [];
  const pigmentTotal = getPigmentTotal(values);
  const blackLoad = getRelativeValue(values, 'ci77499') + getRelativeValue(values, 'ci77266');
  const vehicleRatio = getVehicleTotal(values) / Math.max(getTotalAmount(values), 1);

  if (blackLoad > 0.34) warnings.push('Alta carga de negro: la mezcla puede verse mas fria y aumentar el riesgo de lectura grisacea en cejas.');
  if (getRelativeValue(values, 'ci77891') > 0.28) warnings.push('Alta carga de dioxido de titanio: la mezcla puede verse mas clara, opaca y cubriente.');
  if (getRelativeValue(values, 'ci77491') > 0.34) warnings.push('Predominio rojizo: la mezcla puede desplazarse hacia un marron calido o rojizo.');
  if (getRelativeValue(values, 'ci77492') > 0.42) warnings.push('Predominio amarillo: puede aportar beige, dorado o calidez, pero tambien reducir sensacion de profundidad.');
  if (vehicleRatio > 0.48) warnings.push('Alta proporcion de vehiculo: la mezcla se interpreta como mas diluida visualmente dentro del simulador.');
  if (pigmentTotal > 0 && pigmentTotal < 16) warnings.push('Mezcla muy debil: agrega pigmentos para visualizar una tinta mas definida.');

  return warnings;
};

export const getFillMessage = (values: MixValues) => {
  const pigmentLoad = pigmentLoadPercent(values);
  if (!getPigmentTotal(values)) return 'Envase vacio';
  if (pigmentLoad > 78) return 'Mezcla visualmente muy cargada';
  if (pigmentLoad < 38) return 'Mezcla visualmente diluida';
  return 'Carga pigmentaria equilibrada';
};

export const analyzeMix = (values: MixValues): MixAnalysis => {
  const mixed = calculateMixedColor(values);
  return {
    ...mixed,
    pigmentLoad: pigmentLoadPercent(values),
    totalAmount: getTotalAmount(values),
    temperature: calculateTemperature(values),
    depth: calculateDepth(values),
    opacity: calculateOpacity(values),
    risk: calculateRisk(values),
    name: generateColorName(values),
    reading: generateTechnicalReading(values),
    warnings: generateWarnings(values),
    fillMessage: getFillMessage(values),
  };
};
