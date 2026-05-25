export type IngredientType =
  | 'pigmento'
  | 'vehiculo'
  | 'humectante'
  | 'conservante'
  | 'modificador';

export type IngredientId =
  | 'ci77491'
  | 'ci77492'
  | 'ci77499'
  | 'ci77891'
  | 'ci77266'
  | 'glycerin'
  | 'water'
  | 'alcohol';

export type Ingredient = {
  id: IngredientId;
  commonName: string;
  ci?: string;
  type: IngredientType;
  baseColor: string;
  description: string;
  properties: {
    warm?: number;
    cool?: number;
    opacity?: number;
    darkness?: number;
    lightening?: number;
    strength?: number;
  };
  pigment: boolean;
};

export type MixValues = Record<IngredientId, number>;

export type Temperature = 'Calido' | 'Neutro' | 'Frio';
export type Depth = 'Muy claro' | 'Claro' | 'Medio' | 'Oscuro' | 'Muy oscuro';
export type Opacity = 'Baja' | 'Media' | 'Alta';
export type Risk = 'Bajo' | 'Medio' | 'Alto';

export type MixAnalysis = {
  color: string;
  displayColor: string;
  pigmentLoad: number;
  totalAmount: number;
  temperature: Temperature;
  depth: Depth;
  opacity: Opacity;
  risk: Risk;
  name: string;
  reading: string[];
  warnings: string[];
  fillMessage: string;
};

export type Preset = {
  name: string;
  values: Partial<MixValues>;
};
