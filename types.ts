export interface Property {
  id: number;
  terrenoM2: number;
  construccionM2: number;
  habitaciones: number;
  banos: number;
  estacionamiento: number;
  cercadoElectrico: boolean;
  mobiliario: boolean;
  moderna: boolean;
  piscina: boolean;
}

export interface ComparableProperty extends Property {
  precioVenta: number;
  enlace: string;
  fecha: string;
}

export interface SubjectProperty extends Property {}

export interface DescriptiveStats {
  count: number;
  mean: number;
  stdErr: number;
  median: number;
  mode: number | string;
  stdDev: number;
  variance: number;
  kurtosis: number;
  skewness: number;
  range: number;
  min: number;
  max: number;
  pearsonCorrelation: number;
}

export interface AdjustmentDetail {
  reason: string;
  amount: number;
}

export interface ValuationResult {
  stats: DescriptiveStats;
  outliers: { property: ComparableProperty; adjustedPrice: number }[];
  adjustedComparables: { 
    property: ComparableProperty; 
    adjustedPrice: number;
    details: AdjustmentDetail[];
  }[];
}