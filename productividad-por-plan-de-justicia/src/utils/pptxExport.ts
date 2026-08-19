import pptxgen from 'pptxgenjs';
import { JusticePlanInfo } from '../types';

const formatNum = (n: number) => new Intl.NumberFormat('es-MX').format(n);

/**
 * Genera una presentación ejecutiva PowerPoint (.pptx) profesional
 * con la identidad institucional de IMSS-BIENESTAR y los 4 indicadores por Plan de Justicia.
 */
export async function generatePPTX(plan: JusticePlanInfo): Promise<void> {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9';

  // Palette constants
  const C_GREEN = '002F2A';
  const C_VINO = '611232';
  const C_GOLD = 'A57F2C';
  const C_BEIGE = 'D8CFBC';
  const C_DARK = '1E293B';
  const C_LIGHT = 'FAF8F5';

  // ==========================================
  // SLIDE 1: PORTADA INSTITUCIONAL
  // ==========================================
  const slide1 = pres.addSlide();
  slide1.background = { color: 'FFFFFF' };

  // Top header bar
  slide1.addShape(pres.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 1.8,
    fill: { color: C_GREEN },
  });

  // Gold accent strip
  slide1.addShape(pres.ShapeType.rect, {
    x: 0,
    y: 1.8,
    w: 13.33,
    h: 0.12,
    fill: { color: C_GOLD },
  });

  slide1.addText('IMSS-BIENESTAR', {
    x: 0.8,
    y: 0.4,
    fontSize: 16,
    bold: true,
    color: C_BEIGE,
    fontFace: 'Montserrat',
  });

  slide1.addText('SERVICIOS PÚBLICOS DE SALUD DEL ESTADO MEXICANO', {
    x: 0.8,
    y: 0.9,
    fontSize: 10,
    color: 'FFFFFF',
    fontFace: 'Arial',
  });

  // Main title
  slide1.addText('Productividad por Plan de Justicia', {
    x: 0.8,
    y: 2.6,
    fontSize: 30,
    bold: true,
    color: C_GREEN,
    fontFace: 'Montserrat',
  });

  slide1.addText(`${plan.planName}`, {
    x: 0.8,
    y: 3.4,
    fontSize: 20,
    bold: true,
    color: C_VINO,
    fontFace: 'Montserrat',
  });

  slide1.addText(`Pueblos / Territorio: ${plan.targetPeoples} | Cobertura: ${plan.statesCovered.join(', ')}`, {
    x: 0.8,
    y: 4.2,
    fontSize: 12,
    color: '555555',
    fontFace: 'Arial',
  });

  // KPI boxes in cover
  const kpiData = [
    { title: 'Región', val: plan.region },
    { title: 'Hospitales', val: `${plan.hospitalCount} unidades` },
    { title: 'Centros de Salud', val: `${plan.healthCenterCount} centros` },
    { title: 'Población Beneficiaria', val: `${formatNum(plan.beneficiaryPopulation)} hab.` },
  ];

  kpiData.forEach((kpi, idx) => {
    const xPos = 0.8 + idx * 2.9;
    slide1.addShape(pres.ShapeType.roundRect, {
      x: xPos,
      y: 5.2,
      w: 2.7,
      h: 1.3,
      fill: { color: C_LIGHT },
      line: { color: 'E2E8F0', width: 1 },
      rectRadius: 0.1,
    });
    slide1.addText(kpi.title.toUpperCase(), {
      x: xPos + 0.15,
      y: 5.35,
      w: 2.4,
      fontSize: 9,
      bold: true,
      color: C_GOLD,
    });
    slide1.addText(kpi.val, {
      x: xPos + 0.15,
      y: 5.75,
      w: 2.4,
      fontSize: 13,
      bold: true,
      color: C_DARK,
    });
  });

  // Footer
  slide1.addText('Documento Oficial de Seguimiento a Planes de Justicia en Salud | IMSS-BIENESTAR', {
    x: 0.8,
    y: 7.0,
    fontSize: 9,
    color: '888888',
  });

  // ==========================================
  // SLIDE 2: INDICADORES 1 & 2 (CONSULTAS)
  // ==========================================
  const slide2 = pres.addSlide();
  slide2.background = { color: 'FFFFFF' };

  slide2.addShape(pres.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 0.9,
    fill: { color: C_GREEN },
  });

  slide2.addText(`IMSS-BIENESTAR | ${plan.shortTitle} — Consultas de 1er y 2do Nivel`, {
    x: 0.8,
    y: 0.3,
    fontSize: 15,
    bold: true,
    color: 'FFFFFF',
    fontFace: 'Montserrat',
  });

  // Card 1: Consulta General Table
  slide2.addText('1. Consulta General (Medicina Familiar)', {
    x: 0.8,
    y: 1.3,
    fontSize: 13,
    bold: true,
    color: C_GREEN,
    fontFace: 'Montserrat',
  });

  const c1Rows = [
    [
      { text: 'Año / Métrica', options: { bold: true, fill: { color: C_GREEN }, color: 'FFFFFF' } },
      { text: 'Avance al corte', options: { bold: true, fill: { color: C_GREEN }, color: 'FFFFFF' } },
      { text: 'Resto / Meta', options: { bold: true, fill: { color: C_GREEN }, color: 'FFFFFF' } },
      { text: 'Total Anual', options: { bold: true, fill: { color: C_GREEN }, color: 'FFFFFF' } },
      { text: '% Avance', options: { bold: true, fill: { color: C_GREEN }, color: 'FFFFFF' } },
    ],
    [
      { text: '2024', options: { bold: true } },
      { text: formatNum(plan.chart1.avanceAlCorte[0]) },
      { text: formatNum(plan.chart1.restoDelAno[0] || 0) },
      { text: formatNum(plan.chart1.totales[0]) },
      { text: `${plan.chart1.porcentajesAvance[0]}%` },
    ],
    [
      { text: '2025', options: { bold: true } },
      { text: formatNum(plan.chart1.avanceAlCorte[1]) },
      { text: formatNum(plan.chart1.restoDelAno[1] || 0) },
      { text: formatNum(plan.chart1.totales[1]) },
      { text: `${plan.chart1.porcentajesAvance[1]}%` },
    ],
    [
      { text: '2026 (Meta)', options: { bold: true, color: C_GOLD } },
      { text: formatNum(plan.chart1.avanceAlCorte[2]) },
      { text: formatNum(plan.chart1.meta[2] || 0) },
      { text: formatNum(plan.chart1.totales[2]) },
      { text: `${plan.chart1.porcentajesAvance[2]}%` },
    ],
  ];

  slide2.addTable(c1Rows, {
    x: 0.8,
    y: 1.8,
    w: 5.6,
    fontSize: 10,
    border: { pt: 1, color: 'D8CFBC' },
    align: 'center',
  });

  // Card 2: Consulta de Especialidad Table
  slide2.addText('2. Consulta de Especialidad (Segundo Nivel)', {
    x: 6.9,
    y: 1.3,
    fontSize: 13,
    bold: true,
    color: C_VINO,
    fontFace: 'Montserrat',
  });

  const c2Rows = [
    [
      { text: 'Año / Métrica', options: { bold: true, fill: { color: C_VINO }, color: 'FFFFFF' } },
      { text: 'Avance al corte', options: { bold: true, fill: { color: C_VINO }, color: 'FFFFFF' } },
      { text: 'Resto / Meta', options: { bold: true, fill: { color: C_VINO }, color: 'FFFFFF' } },
      { text: 'Total Anual', options: { bold: true, fill: { color: C_VINO }, color: 'FFFFFF' } },
      { text: '% Avance', options: { bold: true, fill: { color: C_VINO }, color: 'FFFFFF' } },
    ],
    [
      { text: '2024', options: { bold: true } },
      { text: formatNum(plan.chart2.avanceAlCorte[0]) },
      { text: formatNum(plan.chart2.restoDelAno[0] || 0) },
      { text: formatNum(plan.chart2.totales[0]) },
      { text: `${plan.chart2.porcentajesAvance[0]}%` },
    ],
    [
      { text: '2025', options: { bold: true } },
      { text: formatNum(plan.chart2.avanceAlCorte[1]) },
      { text: formatNum(plan.chart2.restoDelAno[1] || 0) },
      { text: formatNum(plan.chart2.totales[1]) },
      { text: `${plan.chart2.porcentajesAvance[1]}%` },
    ],
    [
      { text: '2026 (Meta)', options: { bold: true, color: C_GOLD } },
      { text: formatNum(plan.chart2.avanceAlCorte[2]) },
      { text: formatNum(plan.chart2.meta[2] || 0) },
      { text: formatNum(plan.chart2.totales[2]) },
      { text: `${plan.chart2.porcentajesAvance[2]}%` },
    ],
  ];

  slide2.addTable(c2Rows, {
    x: 6.9,
    y: 1.8,
    w: 5.6,
    fontSize: 10,
    border: { pt: 1, color: 'D8CFBC' },
    align: 'center',
  });

  // Analytical Notes box
  slide2.addShape(pres.ShapeType.roundRect, {
    x: 0.8,
    y: 4.8,
    w: 11.7,
    h: 1.8,
    fill: { color: C_LIGHT },
    line: { color: 'E2E8F0', width: 1 },
  });

  slide2.addText('ACCIONES ESTRATÉGICAS DEL PLAN DE JUSTICIA:', {
    x: 1.0,
    y: 5.0,
    fontSize: 10,
    bold: true,
    color: C_GREEN,
  });

  const actionsText = plan.priorityActions.map((a) => `• ${a}`).join('\n');
  slide2.addText(actionsText, {
    x: 1.0,
    y: 5.3,
    w: 11.3,
    fontSize: 9.5,
    color: '333333',
  });

  // ==========================================
  // SLIDE 3: INDICADORES 3 & 4 (CIRUGÍAS & EGRESOS)
  // ==========================================
  const slide3 = pres.addSlide();
  slide3.background = { color: 'FFFFFF' };

  slide3.addShape(pres.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.33,
    h: 0.9,
    fill: { color: C_VINO },
  });

  slide3.addText(`IMSS-BIENESTAR | ${plan.shortTitle} — Cirugías y Egresos Hospitalarios`, {
    x: 0.8,
    y: 0.3,
    fontSize: 15,
    bold: true,
    color: 'FFFFFF',
    fontFace: 'Montserrat',
  });

  // Table Cirugías
  slide3.addText('3. Procedimientos Quirúrgicos', {
    x: 0.8,
    y: 1.4,
    fontSize: 13,
    bold: true,
    color: C_GREEN,
  });

  const c3Rows = [
    [
      { text: 'Año', options: { bold: true, fill: { color: C_GREEN }, color: 'FFFFFF' } },
      { text: 'Procedimientos', options: { bold: true, fill: { color: C_GREEN }, color: 'FFFFFF' } },
      { text: 'Tipo de Registro', options: { bold: true, fill: { color: C_GREEN }, color: 'FFFFFF' } },
    ],
    [
      { text: '2024' },
      { text: formatNum(plan.chart3.values[0]) },
      { text: 'Histórico consolidado' },
    ],
    [
      { text: '2025' },
      { text: formatNum(plan.chart3.values[1]) },
      { text: 'Histórico consolidado' },
    ],
    [
      { text: '2026 (Meta)' },
      { text: formatNum(plan.chart3.values[2]) },
      { text: 'Meta Plan de Justicia' },
    ],
  ];

  slide3.addTable(c3Rows, {
    x: 0.8,
    y: 1.9,
    w: 5.6,
    fontSize: 10,
    border: { pt: 1, color: 'D8CFBC' },
    align: 'center',
  });

  // Table Egresos
  slide3.addText('4. Egresos Hospitalarios', {
    x: 6.9,
    y: 1.4,
    fontSize: 13,
    bold: true,
    color: C_VINO,
  });

  const c4Rows = [
    [
      { text: 'Año', options: { bold: true, fill: { color: C_VINO }, color: 'FFFFFF' } },
      { text: 'Egresos', options: { bold: true, fill: { color: C_VINO }, color: 'FFFFFF' } },
      { text: 'Tipo de Registro', options: { bold: true, fill: { color: C_VINO }, color: 'FFFFFF' } },
    ],
    [
      { text: '2024' },
      { text: formatNum(plan.chart4.values[0]) },
      { text: 'Histórico consolidado' },
    ],
    [
      { text: '2025' },
      { text: formatNum(plan.chart4.values[1]) },
      { text: 'Histórico consolidado' },
    ],
    [
      { text: '2026 (Meta)' },
      { text: formatNum(plan.chart4.values[2]) },
      { text: 'Meta Plan de Justicia' },
    ],
  ];

  slide3.addTable(c4Rows, {
    x: 6.9,
    y: 1.9,
    w: 5.6,
    fontSize: 10,
    border: { pt: 1, color: 'D8CFBC' },
    align: 'center',
  });

  // Save the presentation
  const safeName = (plan.shortTitle || plan.planName).replace(/[^\w\s]/gi, '').replace(/\s+/g, '_');
  const filename = `IMSS_BIENESTAR_Plan_Justicia_${safeName}.pptx`;
  await pres.writeFile({ fileName: filename });
}
