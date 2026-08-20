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
} from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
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

  const maxTotal = Math.max(...data.totales, ...data.avanceAlCorte, 1) * 1.2;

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
      datalabels: {
        labels: {
          advance: {
            display: (context) => context.datasetIndex === 0 && Number(context.dataset.data[context.dataIndex]) > 0,
            formatter: (_value, context) => formatNumber(data.avanceAlCorte[context.dataIndex]),
            color: '#FFFFFF',
            anchor: 'center',
            align: 'center',
            font: { family: 'Montserrat', size: 10, weight: 'bold' },
          },
          percentage: {
            display: (context) => context.datasetIndex === 0 && Number(context.dataset.data[context.dataIndex]) > 0,
            formatter: (_value, context) => `${data.porcentajesAvance[context.dataIndex]}%`,
            color: '#1E293B',
            anchor: 'end',
            align: 'end',
            offset: 3,
            clip: false,
            font: { family: 'Montserrat', size: 11, weight: 'bold' },
          },
          total: {
            display: (context) => {
              const index = context.dataIndex;
              const topDataset = data.meta[index] ? 2 : data.restoDelAno[index] ? 1 : 0;
              return context.datasetIndex === topDataset;
            },
            formatter: (_value, context) => formatNumber(data.totales[context.dataIndex]),
            color: '#0F172A',
            anchor: 'end',
            align: 'end',
            offset: 18,
            clip: false,
            font: { family: 'Montserrat', size: 11, weight: 'bold' },
          },
        },
      },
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
      <Bar ref={chartRef} data={chartData} options={options} plugins={[ChartDataLabels]} />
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
      datalabels: {
        display: (context) => Number(context.dataset.data[context.dataIndex]) > 0,
        formatter: (value) => formatNumber(Number(value)),
        color: (context) => data.types[context.dataIndex] === 'meta' ? '#A57F2C' : '#0F172A',
        anchor: 'end',
        align: 'end',
        offset: 3,
        clip: false,
        font: { family: 'Montserrat', size: 11, weight: 'bold' },
      },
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
      <Bar ref={chartRef} data={chartData} options={options} plugins={[ChartDataLabels]} />
    </div>
  );
};
