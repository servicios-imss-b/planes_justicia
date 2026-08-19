import React, { useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
  ChartOptions,
  Plugin,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { StackedIndicatorData, BarIndicatorData } from '../types';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Format helper
const formatNumber = (num: number) => {
  return new Intl.NumberFormat('es-MX').format(num);
};

// Institutional Aesthetic Palette
const COLOR_AVANCE = '#002F2A';       // Dark emerald green (Avance al corte)
const COLOR_AVANCE_HOVER = '#004A42';
const COLOR_RESTO = '#D8CFBC';        // Elegant Beige (Resto del año)
const COLOR_RESTO_HOVER = '#C8BEAA';
const COLOR_META = '#A57F2C';         // Warm Ochre Gold (Meta)
const COLOR_META_HOVER = '#BE9539';

interface StackedChartProps {
  data: StackedIndicatorData;
  height?: number;
}

export const StackedProductivityChart: React.FC<StackedChartProps> = ({ data, height = 300 }) => {
  const chartRef = useRef<ChartJS<'bar'>>(null);

  // Custom plugin to draw numbers on top of bars and inside percentages with premium styling
  const customLabelsPlugin: Plugin<'bar'> = {
    id: 'stackedCustomLabelsPretty',
    afterDatasetsDraw(chart) {
      const { ctx, scales: { x, y } } = chart;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      data.years.forEach((year, index) => {
        const total = data.totales[index];
        const avance = data.avanceAlCorte[index];
        const porcentaje = data.porcentajesAvance[index];

        const xPos = x.getPixelForValue(index);
        const yTop = y.getPixelForValue(total);
        const yAvance = y.getPixelForValue(avance);
        const yBottom = y.getPixelForValue(0);

        // 1. Total above the bar with crisp typography
        const totalText = formatNumber(total);
        ctx.font = 'bold 12px "Montserrat", sans-serif';
        ctx.fillStyle = '#0F172A';
        ctx.fillText(totalText, xPos, yTop - 14);

        // 2. Avance number inside the dark green lower bar
        if (avance > 0 && yBottom - yAvance > 22) {
          const avanceMidY = yAvance + (yBottom - yAvance) / 2;
          ctx.font = 'bold 11px "Montserrat", sans-serif';
          ctx.fillStyle = '#FFFFFF';
          ctx.fillText(formatNumber(avance), xPos, avanceMidY);
        }

        // 3. Percentage badge (e.g. 49%, 50%) centered above the green segment
        if (porcentaje !== undefined) {
          const pctText = `${porcentaje}%`;
          ctx.font = 'bold 12px "Montserrat", sans-serif';
          ctx.fillStyle = '#1E293B';
          const pctY = yAvance - 14;
          ctx.fillText(pctText, xPos, pctY);
        }
      });

      ctx.restore();
    },
  };

  const chartData: ChartData<'bar'> = {
    labels: data.years,
    datasets: [
      {
        label: 'Avance al corte',
        data: data.avanceAlCorte,
        backgroundColor: COLOR_AVANCE,
        hoverBackgroundColor: COLOR_AVANCE_HOVER,
        stack: 'Stack 0',
        borderRadius: { topLeft: 0, topRight: 0, bottomLeft: 4, bottomRight: 4 },
        barPercentage: 0.52,
        categoryPercentage: 0.68,
      },
      {
        label: 'Resto del año',
        data: data.restoDelAno.map((val) => val ?? 0),
        backgroundColor: COLOR_RESTO,
        hoverBackgroundColor: COLOR_RESTO_HOVER,
        stack: 'Stack 0',
        borderRadius: { topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0 },
        barPercentage: 0.52,
        categoryPercentage: 0.68,
      },
      {
        label: 'Meta',
        data: data.meta.map((val) => val ?? 0),
        backgroundColor: COLOR_META,
        hoverBackgroundColor: COLOR_META_HOVER,
        stack: 'Stack 0',
        borderRadius: { topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0 },
        barPercentage: 0.52,
        categoryPercentage: 0.68,
      },
    ],
  };

  const maxTotal = Math.max(...data.totales) * 1.2;

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 650,
      easing: 'easeOutQuart',
    },
    layout: {
      padding: {
        top: 26,
        bottom: 8,
        left: 4,
        right: 4,
      },
    },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'rectRounded',
          boxWidth: 14,
          boxHeight: 8,
          padding: 18,
          font: {
            family: 'Plus Jakarta Sans',
            size: 11,
            weight: 600,
          },
          color: '#475569',
          filter: (item) => {
            return ['Resto del año', 'Avance al corte', 'Meta'].includes(item.text);
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 47, 42, 0.96)',
        titleFont: {
          family: 'Montserrat',
          size: 12,
          weight: 'bold',
        },
        bodyFont: {
          family: 'Plus Jakarta Sans',
          size: 11,
        },
        padding: 12,
        cornerRadius: 8,
        boxPadding: 4,
        borderColor: 'rgba(165, 127, 44, 0.4)',
        borderWidth: 1,
        callbacks: {
          title: (items) => `Año ${items[0].label} — ${data.title}`,
          label: (context) => {
            const index = context.dataIndex;
            const datasetLabel = context.dataset.label || '';
            const value = context.parsed.y;
            const total = data.totales[index];
            const pct = total > 0 ? ((value / total) * 100).toFixed(1) : '0';

            if (value === 0) return '';
            return `• ${datasetLabel}: ${formatNumber(value)} ${data.unit} (${pct}%)`;
          },
          afterBody: (items) => {
            const index = items[0].dataIndex;
            return `Total programado / meta: ${formatNumber(data.totales[index])} ${data.unit}`;
          },
        },
      },
    },
    scales: {
      x: {
        stacked: true,
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: 'Montserrat',
            size: 13,
            weight: 'bold',
          },
          color: '#1E293B',
          padding: 6,
        },
      },
      y: {
        stacked: true,
        beginAtZero: true,
        max: maxTotal,
        grid: {
          color: '#F1F5F9',
        },
        border: {
          dash: [4, 4],
        },
        ticks: {
          font: {
            family: 'Plus Jakarta Sans',
            size: 10,
            weight: 500,
          },
          color: '#64748B',
          callback: (value) => formatNumber(Number(value)),
        },
      },
    },
  };

  return (
    <div className="w-full relative" style={{ height }}>
      <Bar ref={chartRef} data={chartData} options={options} plugins={[customLabelsPlugin]} />
    </div>
  );
};

interface SingleBarChartProps {
  data: BarIndicatorData;
  height?: number;
}

export const SingleBarProductivityChart: React.FC<SingleBarChartProps> = ({ data, height = 300 }) => {
  const chartRef = useRef<ChartJS<'bar'>>(null);

  const backgroundColors = data.types.map((type) =>
    type === 'meta' ? COLOR_META : COLOR_RESTO
  );
  const hoverColors = data.types.map((type) =>
    type === 'meta' ? COLOR_META_HOVER : COLOR_RESTO_HOVER
  );

  // Custom plugin to draw numbers on top of bars
  const singleBarLabelsPlugin: Plugin<'bar'> = {
    id: 'singleBarCustomLabelsPretty',
    afterDatasetsDraw(chart) {
      const { ctx, scales: { x, y } } = chart;
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';

      data.years.forEach((year, index) => {
        const val = data.values[index];
        const isMeta = data.types[index] === 'meta';
        const xPos = x.getPixelForValue(index);
        const yTop = y.getPixelForValue(val);

        ctx.font = 'bold 12px "Montserrat", sans-serif';
        ctx.fillStyle = isMeta ? '#A57F2C' : '#0F172A';
        ctx.fillText(formatNumber(val), xPos, yTop - 8);
      });

      ctx.restore();
    },
  };

  const chartData: ChartData<'bar'> = {
    labels: data.years,
    datasets: [
      {
        label: data.title,
        data: data.values,
        backgroundColor: backgroundColors,
        hoverBackgroundColor: hoverColors,
        borderRadius: 6,
        barPercentage: 0.52,
        categoryPercentage: 0.68,
      },
    ],
  };

  const minVal = Math.min(...data.values);
  const maxVal = Math.max(...data.values);
  const step = Math.max(1000, Math.pow(10, Math.floor(Math.log10(maxVal)) - 1) * 5);
  const yMin = Math.max(0, Math.floor((minVal * 0.85) / step) * step);
  const yMax = Math.ceil((maxVal * 1.18) / step) * step;

  const options: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 650,
      easing: 'easeOutQuart',
    },
    layout: {
      padding: {
        top: 26,
        bottom: 8,
        left: 4,
        right: 4,
      },
    },
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 47, 42, 0.96)',
        titleFont: {
          family: 'Montserrat',
          size: 12,
          weight: 'bold',
        },
        bodyFont: {
          family: 'Plus Jakarta Sans',
          size: 11,
        },
        padding: 12,
        cornerRadius: 8,
        borderColor: 'rgba(165, 127, 44, 0.4)',
        borderWidth: 1,
        callbacks: {
          title: (items) => `Año ${items[0].label} — ${data.title}`,
          label: (context) => {
            const index = context.dataIndex;
            const val = data.values[index];
            const isMeta = data.types[index] === 'meta';
            const labelType = isMeta ? 'Meta proyectada' : 'Total anual consolidado';
            return `• ${labelType}: ${formatNumber(val)} ${data.unit}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            family: 'Montserrat',
            size: 13,
            weight: 'bold',
          },
          color: '#1E293B',
          padding: 6,
        },
      },
      y: {
        beginAtZero: false,
        min: yMin,
        max: yMax,
        grid: {
          color: '#F1F5F9',
        },
        border: {
          dash: [4, 4],
        },
        ticks: {
          font: {
            family: 'Plus Jakarta Sans',
            size: 10,
            weight: 500,
          },
          color: '#64748B',
          callback: (value) => formatNumber(Number(value)),
        },
      },
    },
  };

  return (
    <div className="w-full relative" style={{ height }}>
      <Bar ref={chartRef} data={chartData} options={options} plugins={[singleBarLabelsPlugin]} />
    </div>
  );
};
