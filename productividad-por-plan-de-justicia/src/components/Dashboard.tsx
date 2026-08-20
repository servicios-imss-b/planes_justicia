import React, { useState, useRef } from 'react';
import { LayoutGrid, GalleryHorizontal, ListFilter, ChevronLeft, ChevronRight, Activity } from 'lucide-react';
import { ChartCard } from './ChartCard';
import { StackedProductivityChart } from './ProductivityChart';
import { JusticePlanInfo } from '../types';

interface DashboardProps {
  entity: JusticePlanInfo;
}

export const Dashboard: React.FC<DashboardProps> = ({ entity }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'carousel' | 'vertical'>('grid');
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const verticalContainerRef = useRef<HTMLDivElement>(null);

  const formatNumber = (num: number) => new Intl.NumberFormat('es-MX').format(num);

  const indicators = [
    {
      id: 'chart-consulta-general',
      badgeNumber: 1,
      title: entity.chart1.title,
      subtitle: entity.chart1.subtitle,
      unit: entity.chart1.unit,
      kpiSummary: {
        label: 'Meta Anual 2026',
        value: `${formatNumber(entity.chart1.totales[2])} consultas`,
      },
      component: <StackedProductivityChart data={entity.chart1} height={280} />,
      tableData: {
        headers: ['Año', 'Avance al corte', 'Resto del año', 'Total Anual', '% Avance'],
        rows: [
          [
            '2024',
            entity.chart1.avanceAlCorte[0],
            entity.chart1.restoDelAno[0] || 0,
            entity.chart1.totales[0],
            `${entity.chart1.porcentajesAvance[0]}%`,
          ],
          [
            '2025',
            entity.chart1.avanceAlCorte[1],
            entity.chart1.restoDelAno[1] || 0,
            entity.chart1.totales[1],
            `${entity.chart1.porcentajesAvance[1]}%`,
          ],
          [
            '2026 (Meta)',
            entity.chart1.avanceAlCorte[2],
            entity.chart1.meta[2] || 0,
            entity.chart1.totales[2],
            `${entity.chart1.porcentajesAvance[2]}%`,
          ],
        ],
      },
      insights: [
        `Incremento sostenido del ${Math.round(((entity.chart1.totales[2] - entity.chart1.totales[0]) / entity.chart1.totales[0]) * 100)}% proyectado hacia 2026 en el Plan.`,
        'Atención médica directa en unidades rurales con personal bilingüe y promotores de salud comunitaria.',
        'Abasto regular de medicamentos esenciales de primer nivel garantizado por IMSS-BIENESTAR.',
      ],
    },
    {
      id: 'chart-consulta-especialidad',
      badgeNumber: 2,
      title: entity.chart2.title,
      subtitle: entity.chart2.subtitle,
      unit: entity.chart2.unit,
      kpiSummary: {
        label: 'Meta Anual 2026',
        value: `${formatNumber(entity.chart2.totales[2])} consultas`,
      },
      component: <StackedProductivityChart data={entity.chart2} height={280} />,
      tableData: {
        headers: ['Año', 'Avance al corte', 'Resto del año', 'Total Anual', '% Avance'],
        rows: [
          [
            '2024',
            entity.chart2.avanceAlCorte[0],
            entity.chart2.restoDelAno[0] || 0,
            entity.chart2.totales[0],
            `${entity.chart2.porcentajesAvance[0]}%`,
          ],
          [
            '2025',
            entity.chart2.avanceAlCorte[1],
            entity.chart2.restoDelAno[1] || 0,
            entity.chart2.totales[1],
            `${entity.chart2.porcentajesAvance[1]}%`,
          ],
          [
            '2026 (Meta)',
            entity.chart2.avanceAlCorte[2],
            entity.chart2.meta[2] || 0,
            entity.chart2.totales[2],
            `${entity.chart2.porcentajesAvance[2]}%`,
          ],
        ],
      },
      insights: [
        'Fortalecimiento de especialidades troncales: Cirugía General, Medicina Interna, Pediatría y Ginecología.',
        'Despliegue de unidades de telemedicina e interconsulta a distancia para evitar traslados innecesarios.',
        'Jornadas médicas y quirúrgicas especializadas itinerantes en comunidades remotas.',
      ],
    },
    {
      id: 'chart-procedimientos-quirurgicos',
      badgeNumber: 3,
      title: entity.chart3.title,
      subtitle: entity.chart3.subtitle,
      unit: entity.chart3.unit,
      kpiSummary: {
        label: 'Meta 2026',
        value: `${formatNumber(entity.chart3.totales[2])} procedimientos`,
      },
      component: <StackedProductivityChart data={entity.chart3} height={280} />,
      tableData: {
        headers: ['Año', 'Avance al corte', 'Pendiente', 'Total Anual', '% Avance'],
        rows: [
          ['2024', entity.chart3.avanceAlCorte[0], entity.chart3.restoDelAno[0] || 0, entity.chart3.totales[0], `${entity.chart3.porcentajesAvance[0]}%`],
          ['2025', entity.chart3.avanceAlCorte[1], entity.chart3.restoDelAno[1] || 0, entity.chart3.totales[1], `${entity.chart3.porcentajesAvance[1]}%`],
          ['2026 (Meta)', entity.chart3.avanceAlCorte[2], entity.chart3.meta[2] || 0, entity.chart3.totales[2], `${entity.chart3.porcentajesAvance[2]}%`],
        ],
      },
      insights: [
        'Rehabilitación y equipamiento integral de quirófanos en hospitales comunitarios y generales.',
        'Ampliación de cirugías ambulatorias y de corta estancia (cataratas, hernias, salpingoclasias).',
        'Garantía de insumos quirúrgicos y medicamentos anestésicos sin costo para la población.',
      ],
    },
    {
      id: 'chart-egresos-hospitalarios',
      badgeNumber: 4,
      title: entity.chart4.title,
      subtitle: entity.chart4.subtitle,
      unit: entity.chart4.unit,
      kpiSummary: {
        label: 'Meta 2026',
        value: `${formatNumber(entity.chart4.totales[2])} egresos`,
      },
      component: <StackedProductivityChart data={entity.chart4} height={280} />,
      tableData: {
        headers: ['Año', 'Avance al corte', 'Pendiente', 'Total Anual', '% Avance'],
        rows: [
          ['2024', entity.chart4.avanceAlCorte[0], entity.chart4.restoDelAno[0] || 0, entity.chart4.totales[0], `${entity.chart4.porcentajesAvance[0]}%`],
          ['2025', entity.chart4.avanceAlCorte[1], entity.chart4.restoDelAno[1] || 0, entity.chart4.totales[1], `${entity.chart4.porcentajesAvance[1]}%`],
          ['2026 (Meta)', entity.chart4.avanceAlCorte[2], entity.chart4.meta[2] || 0, entity.chart4.totales[2], `${entity.chart4.porcentajesAvance[2]}%`],
        ],
      },
      insights: [
        'Optimización del promedio de días de estancia hospitalaria mediante protocolos de recuperación acelerada.',
        'Atención médica humanizada con respeto a las tradiciones y lenguas originarias.',
        'Seguimiento post-hospitalario en unidades médicas de primer nivel.',
      ],
    },
  ];

  const scrollToCard = (index: number) => {
    setActiveCardIndex(index);
    if (viewMode === 'carousel' && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const card = container.children[index] as HTMLElement | undefined;
      if (card) {
        const centeredLeft = card.offsetLeft - (container.clientWidth - card.clientWidth) / 2;
        container.scrollTo({ left: centeredLeft, behavior: 'smooth' });
      }
    } else if (viewMode === 'vertical' && verticalContainerRef.current) {
      const container = verticalContainerRef.current;
      const card = container.children[index] as HTMLElement | undefined;
      if (card) {
        const centeredTop = card.offsetTop - container.offsetTop - (container.clientHeight - card.clientHeight) / 2;
        container.scrollTo({ top: Math.max(centeredTop, 0), behavior: 'smooth' });
      }
    } else {
      const el = document.getElementById(indicators[index].id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const handleScrollPrev = () => {
    if (activeCardIndex > 0) {
      scrollToCard(activeCardIndex - 1);
    }
  };

  const handleScrollNext = () => {
    if (activeCardIndex < indicators.length - 1) {
      scrollToCard(activeCardIndex + 1);
    }
  };

  return (
    <div className="space-y-4">
      {/* Dashboard Toolbar with View Switcher & Quick Scroll Jumpers */}
      <div className={`flex flex-col sm:flex-row sm:items-center gap-3 bg-white p-3 rounded-2xl border border-gray-200/90 shadow-2xs ${
        viewMode === 'grid' ? 'justify-end' : 'justify-between'
      }`}>
        
        {/* Quick Nav Pills (Jump to card with smooth scroll) */}
        {viewMode !== 'grid' && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <span className="text-[11px] font-bold text-gray-500 flex items-center gap-1 shrink-0 mr-1">
              <Activity className="w-3.5 h-3.5 text-[#002F2A]" />
              Indicadores:
            </span>
            {indicators.map((ind, idx) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => scrollToCard(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer border ${
                  activeCardIndex === idx
                    ? 'bg-[#002F2A] text-white border-[#002F2A] shadow-xs'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <span className="w-4 h-4 rounded-full bg-black/15 text-[10px] flex items-center justify-center font-bold">
                  {ind.badgeNumber}
                </span>
                <span>{ind.title}</span>
              </button>
            ))}
          </div>
        )}

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1 bg-gray-100/90 p-1 rounded-xl border border-gray-200 shrink-0 self-end sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            title="Vista Cuadrícula 2x2"
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'grid'
                ? 'bg-white text-[#002F2A] shadow-2xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Cuadrícula 2x2</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('carousel')}
            title="Vista Carrusel Scroll Horizontal"
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'carousel'
                ? 'bg-white text-[#002F2A] shadow-2xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <GalleryHorizontal className="w-3.5 h-3.5" />
            <span>Carrusel Scroll</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode('vertical')}
            title="Vista Desplazamiento Vertical"
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              viewMode === 'vertical'
                ? 'bg-white text-[#002F2A] shadow-2xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Vertical</span>
          </button>
        </div>

      </div>

      {/* 1. Grid View (2x2 on desktop, 1x4 on mobile) */}
      {viewMode === 'grid' && (
        <div id="dashboard-charts-container" className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {indicators.map((ind, idx) => (
            <div key={ind.id} onMouseEnter={() => setActiveCardIndex(idx)}>
              <ChartCard
                id={ind.id}
                badgeNumber={ind.badgeNumber}
                title={ind.title}
                subtitle={ind.subtitle}
                unit={ind.unit}
                kpiSummary={ind.kpiSummary}
                tableData={ind.tableData}
                insights={ind.insights}
              >
                {ind.component}
              </ChartCard>
            </div>
          ))}
        </div>
      )}

      {/* 2. Carousel / Horizontal Smooth Scroll View with snap */}
      {viewMode === 'carousel' && (
        <div className="relative group/carousel">
          {/* Scroll Navigation Arrows */}
          <button
            type="button"
            onClick={handleScrollPrev}
            disabled={activeCardIndex === 0}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 text-[#002F2A] shadow-xl border border-gray-200 flex items-center justify-center hover:bg-white hover:scale-105 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
            aria-label="Anterior indicador"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={handleScrollNext}
            disabled={activeCardIndex === indicators.length - 1}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/95 text-[#002F2A] shadow-xl border border-gray-200 flex items-center justify-center hover:bg-white hover:scale-105 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
            aria-label="Siguiente indicador"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Horizontal Scroll Track */}
          <div
            id="dashboard-charts-container"
            ref={scrollContainerRef}
            onScroll={(e) => {
              const target = e.currentTarget;
              const viewportCenter = target.scrollLeft + target.clientWidth / 2;
              const cards = Array.from(target.children) as HTMLElement[];
              const idx = cards.reduce((closestIndex, card, index) => {
                const cardCenter = card.offsetLeft + card.clientWidth / 2;
                const closest = cards[closestIndex];
                const closestCenter = closest.offsetLeft + closest.clientWidth / 2;
                return Math.abs(cardCenter - viewportCenter) < Math.abs(closestCenter - viewportCenter)
                  ? index
                  : closestIndex;
              }, 0);
              if (idx !== activeCardIndex && idx >= 0 && idx < indicators.length) {
                setActiveCardIndex(idx);
              }
            }}
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 px-2 scrollbar-none"
          >
            {indicators.map((ind) => (
              <div key={ind.id} className="min-w-full md:min-w-[85%] lg:min-w-[75%] snap-center shrink-0">
                <ChartCard
                  id={ind.id}
                  badgeNumber={ind.badgeNumber}
                  title={ind.title}
                  subtitle={ind.subtitle}
                  unit={ind.unit}
                  kpiSummary={ind.kpiSummary}
                  tableData={ind.tableData}
                  insights={ind.insights}
                >
                  {ind.component}
                </ChartCard>
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {indicators.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => scrollToCard(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  activeCardIndex === idx ? 'w-8 bg-[#002F2A]' : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Ir al indicador ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      )}

      {/* 3. Vertical Scroll View */}
      {viewMode === 'vertical' && (
        <div
          id="dashboard-charts-container"
          ref={verticalContainerRef}
          onScroll={(event) => {
            const container = event.currentTarget;
            const viewportCenter = container.scrollTop + container.clientHeight / 2;
            const cards = Array.from(container.children) as HTMLElement[];
            const idx = cards.reduce((closestIndex, card, index) => {
              const cardCenter = card.offsetTop - container.offsetTop + card.clientHeight / 2;
              const closest = cards[closestIndex];
              const closestCenter = closest.offsetTop - container.offsetTop + closest.clientHeight / 2;
              return Math.abs(cardCenter - viewportCenter) < Math.abs(closestCenter - viewportCenter)
                ? index
                : closestIndex;
            }, 0);
            if (idx !== activeCardIndex) setActiveCardIndex(idx);
          }}
          className="h-[70vh] min-h-[420px] max-h-[760px] space-y-6 overflow-y-auto overscroll-contain scroll-smooth pr-2"
        >
          {indicators.map((ind, idx) => (
            <div key={ind.id} onMouseEnter={() => setActiveCardIndex(idx)}>
              <ChartCard
                id={ind.id}
                badgeNumber={ind.badgeNumber}
                title={ind.title}
                subtitle={ind.subtitle}
                unit={ind.unit}
                kpiSummary={ind.kpiSummary}
                tableData={ind.tableData}
                insights={ind.insights}
              >
                {ind.component}
              </ChartCard>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
