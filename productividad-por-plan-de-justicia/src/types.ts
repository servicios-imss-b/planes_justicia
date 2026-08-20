export interface StackedIndicatorData {
  title: string;
  subtitle: string;
  unit: string;
  years: string[];
  avanceAlCorte: number[]; // Values for "Avance al corte" (green)
  restoDelAno: (number | null)[]; // Values for "Resto del año" (beige)
  meta: (number | null)[]; // Values for "Meta" (gold)
  totales: number[]; // Total combined value
  porcentajesAvance: number[]; // e.g. [49, 49, 50]
}

export interface BarIndicatorData {
  title: string;
  subtitle: string;
  unit: string;
  years: string[];
  values: number[]; // [2024, 2025, 2026]
  types: ('historico' | 'meta')[];
  avanceCorteActual?: number;
  porcentajeCumplimiento?: number;
}

export interface JusticePlanInfo {
  id: string;
  planName: string;
  shortTitle: string;
  lastUpdated: string;
  chart1: StackedIndicatorData;
  chart2: StackedIndicatorData;
  chart3: StackedIndicatorData;
  chart4: StackedIndicatorData;
}

export type JusticePlanDataset = Record<string, JusticePlanInfo>;

// Backward compatibility alias if needed
export type EntityInfo = JusticePlanInfo;
export type EntityDataset = JusticePlanDataset;
