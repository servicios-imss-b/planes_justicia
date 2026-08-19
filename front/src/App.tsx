import React, { useState } from 'react';
import { Header } from './components/Header';
import { JusticePlanSearch } from './components/JusticePlanSearch';
import { Dashboard } from './components/Dashboard';
import { DownloadButtons } from './components/DownloadButtons';
import { InfoModal } from './components/InfoModal';
import { useJusticePlan } from './hooks/useJusticePlan';

export default function App() {
  const {
    selectedPlan,
    setSelectedPlanName,
    searchTerm,
    setSearchTerm,
    activeRegion,
    setActiveRegion,
    filteredPlans,
    regions,
    allPlans,
  } = useJusticePlan('Plan de Justicia y Transformación Nacional (Consolidado)');

  const [isInfoOpen, setIsInfoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-[#002F2A] selection:text-white">
      {/* 1. Header Institucional */}
      <Header
        lastUpdated={selectedPlan.lastUpdated}
        onOpenInfo={() => setIsInfoOpen(true)}
      />

      {/* 2. Buscador y Selector por Plan de Justicia */}
      <JusticePlanSearch
        selectedPlan={selectedPlan}
        onSelectPlan={setSelectedPlanName}
        filteredPlans={filteredPlans}
        allPlans={allPlans}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        activeRegion={activeRegion}
        onRegionChange={setActiveRegion}
        regions={regions}
      />

      {/* 3. Área Principal del Dashboard con Scroll y Vistas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Tablero de 4 gráficas interactivas con soporte de scroll y carrusel */}
        <Dashboard entity={selectedPlan} />

        {/* Botones de Descarga (PPTX, PNG y CSV) */}
        <DownloadButtons entity={selectedPlan} />
      </main>

      {/* 4. Footer Institucional */}
      <footer className="bg-[#FAF8F5] border-t border-[#EAE3D6] py-6 px-4 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-gray-700 font-medium">
            <span className="w-2 h-2 rounded-full bg-[#002F2A]"></span>
            <span>Gobierno de México • IMSS-BIENESTAR</span>
          </div>
          <p className="text-[11px] text-gray-400">
            Sistema de Monitoreo de Productividad en Salud por Plan de Justicia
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
