import { ComparableProperty, SubjectProperty } from './types';

export const COMPARABLE_PROPERTIES: ComparableProperty[] = [
  { 
    id: 1, 
    terrenoM2: 299, 
    construccionM2: 226.40, 
    habitaciones: 4, 
    banos: 4, 
    estacionamiento: 2, 
    cercadoElectrico: true, 
    mobiliario: true, 
    moderna: true, 
    piscina: true, 
    precioVenta: 60000,
    enlace: "https://www.instagram.com/reel/DTxp-6XgAZO/?igsh=MTY2eGRjMDNmYmFkZQ==",
    fecha: "Concretado en Enero 2.026"
  },
  { 
    id: 2, 
    terrenoM2: 1036, 
    construccionM2: 490.25, 
    habitaciones: 4, 
    banos: 4, 
    estacionamiento: 6, 
    cercadoElectrico: false, 
    mobiliario: true, 
    moderna: false, 
    piscina: false, 
    precioVenta: 40000,
    enlace: "https://www.instagram.com/p/DGOVwsGRwSs/?igsh=NjhzNjFnNmZldmU4",
    fecha: "Concretado en Abril 2.025"
  },
  { 
    id: 3, 
    terrenoM2: 1296, 
    construccionM2: 265.48, 
    habitaciones: 3, 
    banos: 3, 
    estacionamiento: 13, 
    cercadoElectrico: true, 
    mobiliario: false, 
    moderna: false, 
    piscina: false, 
    precioVenta: 50000,
    enlace: "https://www.instagram.com/reel/DL2ihovR6Xn/?igsh=cmg1anJmZm5rZjdo",
    fecha: "Concretado en Agosto 2.025"
  },
  { 
    id: 4, 
    terrenoM2: 588.36, 
    construccionM2: 423, 
    habitaciones: 6, 
    banos: 5, 
    estacionamiento: 4, 
    cercadoElectrico: false, 
    mobiliario: false, 
    moderna: false, 
    piscina: false, 
    precioVenta: 45000,
    enlace: "https://www.instagram.com/reel/CtgtS8QseBY/?igsh=MXNmdGVPZXVoaWVmYg==",
    fecha: "Concretado en Enero 2.025"
  },
  { 
    id: 5, 
    terrenoM2: 750, 
    construccionM2: 320, 
    habitaciones: 5, 
    banos: 4, 
    estacionamiento: 3, 
    cercadoElectrico: false, 
    mobiliario: true, 
    moderna: false, 
    piscina: false, 
    precioVenta: 60000,
    enlace: "https://drive.google.com/drive/folders/1rIH96Tn5yzFj-L0HotIWxiDgfb_d7-kK?usp=sharing",
    fecha: "En venta desde Octubre 2.025"
  },
];

export const SUBJECT_PROPERTY: SubjectProperty = {
  id: 1,
  terrenoM2: 472.60,
  construccionM2: 200,
  habitaciones: 3,
  banos: 2,
  estacionamiento: 4,
  cercadoElectrico: true,
  mobiliario: false,
  moderna: false,
  piscina: false,
};

// Helper for formatting currency values
export const formatCurrency = (value: number, symbol: string): string => {
  if (isNaN(value)) return `${symbol} --,--`;
  const options = { minimumFractionDigits: 2, maximumFractionDigits: 2 };
  const formattedValue = value.toLocaleString('de-DE', options);
  return `${symbol} ${formattedValue}`;
};