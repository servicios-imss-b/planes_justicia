import { JusticePlanInfo, StackedIndicatorData } from '../types';

export interface CluesChoice {
  value: string;
  label: string;
}

interface CluesSeriesRow {
  anio: number;
  avance: number;
  total: number;
}

interface CluesSeries {
  key: string;
  titulo: string;
  series: CluesSeriesRow[];
}

interface CluesResponse {
  clues: string;
  dashboard: { productividad: CluesSeries[] };
  historico: Array<{ fecha?: string }>;
}

const API_URL = '/api/clues';

const CHART_CONFIG = {
  consulta_general: ['Consulta general', 'Consultas de medicina general y primer nivel', 'consultas'],
  consulta_especialidad: ['Consulta de especialidad', 'Atención médica ambulatoria especializada', 'consultas'],
  procedimientos_qx: ['Procedimientos quirúrgicos', 'Procedimientos registrados por CLUES', 'procedimientos'],
  egresos: ['Egresos', 'Egresos hospitalarios registrados', 'egresos'],
} as const;

function emptyChart(key: keyof typeof CHART_CONFIG): StackedIndicatorData {
  const [title, subtitle, unit] = CHART_CONFIG[key];
  return {
    title,
    subtitle,
    unit,
    years: ['2024', '2025', '2026'],
    avanceAlCorte: [0, 0, 0],
    restoDelAno: [0, 0, null],
    meta: [null, null, 0],
    totales: [0, 0, 0],
    porcentajesAvance: [0, 0, 0],
  };
}

export function emptyCluesEntity(choice: CluesChoice): JusticePlanInfo {
  return {
    id: choice.value,
    planName: choice.label,
    shortTitle: choice.label,
    lastUpdated: 'Cargando productividad...',
    chart1: emptyChart('consulta_general'),
    chart2: emptyChart('consulta_especialidad'),
    chart3: emptyChart('procedimientos_qx'),
    chart4: emptyChart('egresos'),
  };
}

function stacked(series: CluesSeries | undefined, key: keyof typeof CHART_CONFIG): StackedIndicatorData {
  const chart = emptyChart(key);
  if (!series) return chart;

  const rows = [2024, 2025, 2026].map(
    (year) => series.series.find((row) => Number(row.anio) === year) || { anio: year, avance: 0, total: 0 },
  );
  const advances = rows.map((row) => Number(row.avance) || 0);
  const totals = rows.map((row) => Number(row.total) || 0);
  const pending = rows.map((row) => Math.max((Number(row.total) || 0) - (Number(row.avance) || 0), 0));

  return {
    ...chart,
    avanceAlCorte: advances,
    restoDelAno: [pending[0], pending[1], null],
    meta: [null, null, pending[2]],
    totales: totals,
    porcentajesAvance: totals.map((total, index) => total > 0 ? Math.round(advances[index] / total * 100) : 0),
  };
}

export async function loadCluesChoices(): Promise<CluesChoice[]> {
  const response = await fetch(`${API_URL}/choices`);
  if (!response.ok) throw new Error('No fue posible cargar el catálogo CLUES');
  return response.json();
}

export async function loadCluesEntity(choice: CluesChoice, signal?: AbortSignal): Promise<JusticePlanInfo> {
  const response = await fetch(`${API_URL}/consulta?clues=${encodeURIComponent(choice.value)}`, { signal });
  if (!response.ok) throw new Error(`No fue posible consultar ${choice.value}`);
  const data = await response.json() as CluesResponse;
  const series = Object.fromEntries(data.dashboard.productividad.map((item) => [item.key, item]));
  const dates = data.historico.map((row) => row.fecha).filter((date): date is string => Boolean(date)).sort();

  return {
    id: choice.value,
    planName: choice.label,
    shortTitle: choice.label,
    lastUpdated: dates.length ? `Corte: ${dates[dates.length - 1]}` : 'Sin fecha de corte',
    chart1: stacked(series.consulta_general, 'consulta_general'),
    chart2: stacked(series.consulta_especialidad, 'consulta_especialidad'),
    chart3: stacked(series.procedimientos_qx, 'procedimientos_qx'),
    chart4: stacked(series.egresos, 'egresos'),
  };
}