import html2canvas from 'html2canvas';
import { JusticePlanInfo } from '../types';

/**
 * Captura el contenedor de gráficas del dashboard y lo descarga en alta resolución PNG.
 */
export async function downloadDashboardImage(
  elementId: string = 'dashboard-charts-container',
  planName: string = 'Plan_Justicia'
): Promise<void> {
  const element = document.getElementById(elementId) || document.querySelector('main');
  if (!element) {
    throw new Error('Elemento del tablero no encontrado');
  }

  const canvas = await html2canvas(element as HTMLElement, {
    scale: 2,
    backgroundColor: '#FFFFFF',
    useCORS: true,
    logging: false,
  });

  const dataUrl = canvas.toDataURL('image/png');
  const safeName = planName.replace(/[^\w\s]/gi, '').replace(/\s+/g, '_');
  const link = document.createElement('a');
  link.download = `IMSS_BIENESTAR_Graficas_${safeName}.png`;
  link.href = dataUrl;
  link.click();
}

/**
 * Exporta todos los indicadores del Plan de Justicia a un archivo CSV estructurado.
 */
export function exportEntityDataCSV(plan: JusticePlanInfo): void {
  const formatVal = (v: number | null | undefined) => (v !== null && v !== undefined ? v : '');

  const rows = [
    ['IMSS-BIENESTAR - PRODUCTIVIDAD POR PLAN DE JUSTICIA'],
    ['Plan de Justicia', plan.planName],
    ['Pueblos / Territorio', plan.targetPeoples],
    ['Estados de Cobertura', plan.statesCovered.join('; ')],
    ['Región', plan.region],
    ['Hospitales', plan.hospitalCount],
    ['Centros de Salud', plan.healthCenterCount],
    ['Población Objetivo', plan.beneficiaryPopulation],
    ['Última actualización', plan.lastUpdated],
    [],
    ['INDICADOR 1: CONSULTA GENERAL (MEDICINA FAMILIAR)'],
    ['Año', 'Avance al corte', 'Resto del año', 'Meta', 'Total Anual', '% Avance'],
    [
      '2024',
      formatVal(plan.chart1.avanceAlCorte[0]),
      formatVal(plan.chart1.restoDelAno[0]),
      formatVal(plan.chart1.meta[0]),
      formatVal(plan.chart1.totales[0]),
      `${plan.chart1.porcentajesAvance[0]}%`,
    ],
    [
      '2025',
      formatVal(plan.chart1.avanceAlCorte[1]),
      formatVal(plan.chart1.restoDelAno[1]),
      formatVal(plan.chart1.meta[1]),
      formatVal(plan.chart1.totales[1]),
      `${plan.chart1.porcentajesAvance[1]}%`,
    ],
    [
      '2026',
      formatVal(plan.chart1.avanceAlCorte[2]),
      formatVal(plan.chart1.restoDelAno[2]),
      formatVal(plan.chart1.meta[2]),
      formatVal(plan.chart1.totales[2]),
      `${plan.chart1.porcentajesAvance[2]}%`,
    ],
    [],
    ['INDICADOR 2: CONSULTA DE ESPECIALIDAD (SEGUNDO NIVEL)'],
    ['Año', 'Avance al corte', 'Resto del año', 'Meta', 'Total Anual', '% Avance'],
    [
      '2024',
      formatVal(plan.chart2.avanceAlCorte[0]),
      formatVal(plan.chart2.restoDelAno[0]),
      formatVal(plan.chart2.meta[0]),
      formatVal(plan.chart2.totales[0]),
      `${plan.chart2.porcentajesAvance[0]}%`,
    ],
    [
      '2025',
      formatVal(plan.chart2.avanceAlCorte[1]),
      formatVal(plan.chart2.restoDelAno[1]),
      formatVal(plan.chart2.meta[1]),
      formatVal(plan.chart2.totales[1]),
      `${plan.chart2.porcentajesAvance[1]}%`,
    ],
    [
      '2026',
      formatVal(plan.chart2.avanceAlCorte[2]),
      formatVal(plan.chart2.restoDelAno[2]),
      formatVal(plan.chart2.meta[2]),
      formatVal(plan.chart2.totales[2]),
      `${plan.chart2.porcentajesAvance[2]}%`,
    ],
    [],
    ['INDICADOR 3: PROCEDIMIENTOS QUIRÚRGICOS'],
    ['Año', 'Cirugías', 'Tipo'],
    ['2024', plan.chart3.values[0], 'Histórico consolidado'],
    ['2025', plan.chart3.values[1], 'Histórico consolidado'],
    ['2026', plan.chart3.values[2], 'Meta Plan de Justicia'],
    [],
    ['INDICADOR 4: EGRESOS HOSPITALARIOS'],
    ['Año', 'Egresos', 'Tipo'],
    ['2024', plan.chart4.values[0], 'Histórico consolidado'],
    ['2025', plan.chart4.values[1], 'Histórico consolidado'],
    ['2026', plan.chart4.values[2], 'Meta Plan de Justicia'],
  ];

  const csvContent =
    '\uFEFF' + rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const safeName = (plan.shortTitle || plan.planName).replace(/[^\w\s]/gi, '').replace(/\s+/g, '_');
  link.href = URL.createObjectURL(blob);
  link.download = `IMSS_BIENESTAR_Datos_${safeName}.csv`;
  link.click();
}
