import { JusticePlanDataset, StackedIndicatorData } from '../types';

interface JsonChart {
  title: string;
  unit: string;
  years: string[];
  advance: number[];
  pending: number[];
  total: number[];
  percentage: number[];
}

interface JsonPlan {
  id: string;
  name: string;
  cutoffDate: string;
  charts: {
    consulta_general: JsonChart;
    consulta_especialidad: JsonChart;
    procedimientos_qx: JsonChart;
    egresos: JsonChart;
  };
}

interface ProductivityJson {
  plans: JsonPlan[];
}

function shortTitle(planName: string) {
  return planName === 'NACIONAL-PLANES DE JUSTICIA'
    ? 'NACIONAL-PLANES DE JUSTICIA'
    : planName.replace(/^Plan\s+/i, '').slice(0, 72);
}

function stacked(chart: JsonChart, subtitle: string): StackedIndicatorData {
  return {
    title: chart.title,
    subtitle,
    unit: chart.unit,
    years: chart.years,
    avanceAlCorte: chart.advance,
    restoDelAno: [chart.pending[0], chart.pending[1], null],
    meta: [null, null, chart.pending[2]],
    totales: chart.total,
    porcentajesAvance: chart.percentage,
  };
}

export async function loadProductivityPlans(): Promise<JusticePlanDataset> {
  const response = await fetch(new URL('data/productivity-data.json', document.baseURI));
  if (!response.ok) throw new Error(`No fue posible cargar los datos (${response.status})`);

  const data = await response.json() as ProductivityJson;
  return Object.fromEntries(data.plans.map((plan) => [plan.id, {
    id: plan.id,
    planName: plan.name,
    shortTitle: shortTitle(plan.name),
    lastUpdated: `Corte: ${plan.cutoffDate}`,
    chart1: stacked(plan.charts.consulta_general, 'Consultas de medicina general y primer nivel'),
    chart2: stacked(plan.charts.consulta_especialidad, 'Atención médica ambulatoria especializada'),
    chart3: stacked(plan.charts.procedimientos_qx, 'Procedimientos registrados por el Plan de Justicia'),
    chart4: stacked(plan.charts.egresos, 'Egresos hospitalarios registrados'),
  }]));
}