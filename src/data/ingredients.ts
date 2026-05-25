import type { Ingredient, MixValues } from '../types';

export const ingredients: Ingredient[] = [
  {
    id: 'ci77491',
    commonName: 'Oxido de hierro rojo',
    ci: 'CI 77491',
    type: 'pigmento',
    baseColor: '#a94a35',
    description: 'Aporta calidez rojiza y lectura marron calida dentro del simulador.',
    properties: { warm: 0.9, opacity: 0.55, darkness: 0.48, strength: 1 },
    pigment: true,
  },
  {
    id: 'ci77492',
    commonName: 'Oxido de hierro amarillo',
    ci: 'CI 77492',
    type: 'pigmento',
    baseColor: '#c6922e',
    description: 'Aporta calidez dorada, beige y una base amarilla conceptual.',
    properties: { warm: 0.85, opacity: 0.5, darkness: 0.28, strength: 0.92 },
    pigment: true,
  },
  {
    id: 'ci77499',
    commonName: 'Oxido de hierro negro',
    ci: 'CI 77499',
    type: 'pigmento',
    baseColor: '#262322',
    description: 'Oscurece, suma profundidad y puede enfriar visualmente la mezcla.',
    properties: { cool: 0.55, opacity: 0.78, darkness: 0.88, strength: 1.2 },
    pigment: true,
  },
  {
    id: 'ci77891',
    commonName: 'Dioxido de titanio',
    ci: 'CI 77891',
    type: 'pigmento',
    baseColor: '#f8f3ed',
    description: 'Aclara, aumenta opacidad y da un efecto mas cubriente en la lectura visual.',
    properties: { opacity: 0.96, lightening: 0.9, darkness: 0.04, strength: 1.05 },
    pigment: true,
  },
  {
    id: 'ci77266',
    commonName: 'Carbon Black',
    ci: 'CI 77266',
    type: 'pigmento',
    baseColor: '#090909',
    description: 'Negro muy potente: intensifica, oscurece y enfria mas que el oxido negro.',
    properties: { cool: 0.95, opacity: 0.9, darkness: 0.98, strength: 1.85 },
    pigment: true,
  },
  {
    id: 'glycerin',
    commonName: 'Glicerina',
    type: 'humectante',
    baseColor: '#e8d8c8',
    description: 'Humectante y vehiculo: aporta cuerpo conceptual y reduce la carga relativa.',
    properties: {},
    pigment: false,
  },
  {
    id: 'water',
    commonName: 'Agua purificada',
    type: 'vehiculo',
    baseColor: '#d8edf4',
    description: 'Vehiculo/diluyente educativo: baja la intensidad relativa de pigmento.',
    properties: {},
    pigment: false,
  },
  {
    id: 'alcohol',
    commonName: 'Alcohol / conservante educativo',
    type: 'conservante',
    baseColor: '#f1ece6',
    description: 'Componente de soporte para explicar estructura conceptual, sin impacto tonal.',
    properties: {},
    pigment: false,
  },
];

export const emptyMixValues: MixValues = ingredients.reduce((values, ingredient) => {
  values[ingredient.id] = 0;
  return values;
}, {} as MixValues);
