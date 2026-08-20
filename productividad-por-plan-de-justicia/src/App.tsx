import React, { useState } from 'react';
import { Header } from './components/Header';
import { JusticePlanSearch } from './components/JusticePlanSearch';
import { Dashboard } from './components/Dashboard';
import { DownloadButtons } from './components/DownloadButtons';
import { InfoModal } from './components/InfoModal';
import { useJusticePlan } from './hooks/useJusticePlan';
import { useCluesProductivity } from './hooks/useCluesProductivity';

type ViewMode = 'plans' | 'clues';

export default function App() {
  const plans = useJusticePlan('NACIONAL-PLANES DE JUSTICIA');
  const clues = useCluesProductivity();
  const [viewMode, setViewMode] = useState<ViewMode>('plans');
  const {
    selectedPlan,
    setSelectedPlanName,
    searchTerm,
    setSearchTerm,
    filteredPlans,
    allPlans,
  } = plans;

  const activeEntity = viewMode === 'plans' ? selectedPlan : clues.selectedEntity;

  const [isInfoOpen, setIsInfoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-[#002F2A] selection:text-white">
      {/* 1. Header Institucional */}
      <Header
        lastUpdated={activeEntity.lastUpdated}
        onOpenInfo={() => setIsInfoOpen(true)}
        title={viewMode === 'plans' ? 'Productividad por Plan de Justicia' : 'Productividad CLUES'}
        badge={viewMode === 'plans' ? 'PLANES DE JUSTICIA' : 'CLUES'}
      />

      <nav className="bg-[#F4F1EA] border-b border-[#DED6C7] px-4 py-2" aria-label="Tipo de productividad">
        <div className="max-w-7xl mx-auto flex w-fit rounded-lg border border-[#CFC5B2] bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode('plans')}
            className={`px-4 py-2 text-sm font-bold rounded-md transition-colors ${viewMode === 'plans' ? 'bg-[#002F2A] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Planes de Justicia
          </button>
          <button
            type="button"
            onClick={() => setViewMode('clues')}
            className={`px-4 py-2 text-sm font-bold rounded-md transition-colors ${viewMode === 'clues' ? 'bg-[#611232] text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Productividad CLUES
          </button>
        </div>
      </nav>

      {/* 2. Buscador y Selector por Plan de Justicia */}
      {viewMode === 'plans' ? (
        <JusticePlanSearch
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlanName}
          filteredPlans={filteredPlans}
          allPlans={allPlans}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
      ) : (
        <JusticePlanSearch
          selectedPlan={clues.selectedEntity}
          onSelectPlan={clues.setSelectedId}
          filteredPlans={clues.filteredEntities}
          allPlans={clues.allEntities}
          searchTerm={clues.searchTerm}
          onSearchChange={clues.setSearchTerm}
          label="CLUES:"
          helperText="Selecciona o busca una unidad"
          placeholder="Buscar por CLUES o nombre de unidad..."
          activeLabel="CLUES Activa"
          emptyText="No se encontraron CLUES"
        />
      )}

      {/* 3. Área Principal del Dashboard con Scroll y Vistas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Tablero de 4 gráficas interactivas con soporte de scroll y carrusel */}
        <Dashboard entity={activeEntity} />

        {/* Botones de Descarga (PPTX, PNG y CSV) */}
        <DownloadButtons entity={activeEntity} source={viewMode} />
      </main>

      {/* 4. Footer Institucional */}
      <footer className="bg-[#FAF8F5] border-t border-[#EAE3D6] py-6 px-4 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-gray-700 font-medium">
            <span className="w-2 h-2 rounded-full bg-[#002F2A]"></span>
            <span>Gobierno de México • IMSS-BIENESTAR</span>
          </div>
          <p className="text-[11px] text-gray-400">
            Sistema de Monitoreo de Productividad en Salud
          </p>
          <div className="flex items-center gap-3 text-[11px] text-gray-500">
            <button
              onClick={() => setIsInfoOpen(true)}
              className="hover:text-[#002F2A] underline cursor-pointer"
            >
              Ficha Técnica Metodológica
            </button>
            <span>•</span>
            <span>Versión 2.5 (Static/GH-Pages)</span>
          </div>
        </div>
      </footer>

      {/* Modal de Información Metodológica */}
      <InfoModal isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} />
    </div>
  );
}
