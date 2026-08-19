import React, { useState, useRef, useEffect } from 'react';
import { Search, Compass, Building2, Users, ChevronDown, Check, Sparkles, MapPin, Tag } from 'lucide-react';
import { JusticePlanInfo } from '../types';

interface JusticePlanSearchProps {
  selectedPlan: JusticePlanInfo;
  onSelectPlan: (name: string) => void;
  filteredPlans: string[];
  allPlans: Record<string, JusticePlanInfo>;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  activeRegion: string;
  onRegionChange: (region: string) => void;
  regions: string[];
}

export const JusticePlanSearch: React.FC<JusticePlanSearchProps> = ({
  selectedPlan,
  onSelectPlan,
  filteredPlans,
  allPlans,
  searchTerm,
  onSearchChange,
  activeRegion,
  onRegionChange,
  regions,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const formatNumber = (num: number) => new Intl.NumberFormat('es-MX').format(num);

  const quickFilterPlans = [
    { label: 'Nacional', key: 'Plan de Justicia y Transformación Nacional (Consolidado)' },
    { label: 'Yaqui', key: 'Plan de Justicia del Pueblo Yaqui' },
    { label: 'Wixárika / Náayeri', key: "Plan de Justicia de los Pueblos Wixárika, Náayeri, O'dam y Mexikan" },
    { label: 'Montaña de Guerrero', key: 'Plan de Justicia para la Montaña de Guerrero' },
    { label: 'Oaxaca (Triqui/Mixe)', key: 'Plan de Justicia para los Pueblos Indígenas de Oaxaca (Triqui, Mixe, Chatino y Zapoteco)' },
    { label: 'Maya Peninsular', key: 'Plan de Justicia para el Pueblo Maya Peninsular' },
    { label: 'Raramuri', key: 'Plan de Justicia para el Pueblo Raramuri (Sierra Tarahumara)' },
  ];

  return (
    <section className="bg-white border-b border-gray-200/90 shadow-2xs py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-4">
        
        {/* Top Search Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3.5">
          
          {/* Label and Search Autocomplete */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 max-w-3xl">
            <div className="flex items-center gap-2 shrink-0">
              <div className="w-8 h-8 rounded-lg bg-[#002F2A]/10 text-[#002F2A] flex items-center justify-center">
                <Compass className="w-4 h-4 text-[#A57F2C]" />
              </div>
              <div>
                <label htmlFor="justice-plan-search-input" className="text-sm font-bold text-gray-900 tracking-tight block">
                  Plan de Justicia:
                </label>
                <span className="text-[11px] text-gray-500 hidden sm:inline">Selecciona o busca un plan</span>
              </div>
            </div>

            {/* Input and Dropdown */}
            <div ref={dropdownRef} className="relative flex-1">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="justice-plan-search-input"
                  type="text"
                  placeholder="Buscar por Plan de Justicia, pueblo indígena o estado..."
                  value={searchTerm}
                  onFocus={() => setIsOpen(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setIsOpen(true);
                  }}
                  className="w-full pl-9.5 pr-10 py-2.5 text-sm bg-gray-50/90 hover:bg-gray-50 focus:bg-white border border-gray-300 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#002F2A] focus:border-transparent transition-all shadow-2xs font-medium"
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-gray-600 rounded-md"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Dropdown Menu */}
              {isOpen && (
                <div className="absolute z-50 mt-1.5 w-full bg-white rounded-xl shadow-2xl border border-gray-200 max-h-80 overflow-y-auto divide-y divide-gray-100 py-1.5 animate-in fade-in zoom-in-95 duration-150">
                  {filteredPlans.length > 0 ? (
                    filteredPlans.map((name) => {
                      const plan = allPlans[name];
                      const isSelected = selectedPlan.planName === name;
                      return (
                        <button
                          key={name}
                          type="button"
                          onClick={() => {
                            onSelectPlan(name);
                            onSearchChange('');
                            setIsOpen(false);
                          }}
                          className={`w-full text-left px-4 py-3 text-xs flex items-start justify-between transition-colors gap-2 ${
                            isSelected
                              ? 'bg-[#002F2A]/10 text-[#002F2A] font-bold border-l-4 border-[#002F2A]'
                              : 'hover:bg-gray-50/90 text-gray-700'
                          }`}
                        >
                          <div className="space-y-0.5 flex-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-sm text-gray-900">{plan.shortTitle}</span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 font-semibold">
                                {plan.region}
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-500 line-clamp-1 font-normal">
                              {plan.targetPeoples}
                            </p>
                            <div className="flex items-center gap-2 text-[10px] text-gray-400">
                              <span>Estados: {plan.statesCovered.join(', ')}</span>
                              <span>•</span>
                              <span>{plan.hospitalCount} hosp. / {plan.healthCenterCount} centros</span>
                            </div>
                          </div>

                          {isSelected && (
                            <div className="p-1 rounded-full bg-[#002F2A] text-white shrink-0 mt-1">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                          )}
                        </button>
                      );
                    })
                  ) : (
                    <div className="px-4 py-6 text-center text-xs text-gray-500">
                      No se encontraron Planes de Justicia con "<span className="font-semibold text-gray-800">{searchTerm}</span>"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Quick Region Selector */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <span className="text-[11px] font-semibold text-gray-400 shrink-0 mr-1">Región:</span>
            {regions.map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => onRegionChange(reg)}
                className={`text-xs px-3 py-1.5 rounded-full whitespace-nowrap font-semibold transition-all cursor-pointer ${
                  activeRegion === reg
                    ? 'bg-[#002F2A] text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200/90'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

        </div>

        {/* Quick Plan Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs scrollbar-none">
          <span className="text-[11px] text-gray-400 shrink-0 flex items-center gap-1 font-medium">
            <Tag className="w-3 h-3 text-[#A57F2C]" />
            Planes destacados:
          </span>
          {quickFilterPlans.map((item) => {
            const isCurrent = selectedPlan.planName === item.key;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onSelectPlan(item.key)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all cursor-pointer border ${
                  isCurrent
                    ? 'bg-[#002F2A] text-white border-[#002F2A] shadow-2xs font-semibold'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100 hover:border-gray-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Selected Plan Details Card */}
        <div className="bg-gradient-to-br from-[#FAF8F5] via-white to-[#F6F2EB] border border-[#E8DFC8] rounded-2xl p-4 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          
          {/* Plan Info */}
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] uppercase font-black tracking-wider text-[#611232] bg-[#611232]/10 px-2 py-0.5 rounded">
                Plan Activo
              </span>
              <h2 className="text-base sm:text-lg font-black text-[#002F2A] tracking-tight">
                {selectedPlan.planName}
              </h2>
            </div>
            
            <p className="text-xs text-gray-700 font-medium flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#A57F2C] shrink-0" />
              <span><strong>Pueblos / Beneficiarios:</strong> {selectedPlan.targetPeoples}</span>
            </p>

            <div className="flex items-center gap-3 text-[11px] text-gray-500 pt-0.5 flex-wrap">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#611232]" />
                <strong>Cobertura:</strong> {selectedPlan.statesCovered.join(', ')}
              </span>
              <span>•</span>
              <span><strong>Región:</strong> {selectedPlan.region}</span>
            </div>
          </div>

          {/* Infrastructure Metrics */}
          <div className="flex items-center gap-4 sm:gap-6 border-t lg:border-t-0 pt-3 lg:pt-0 border-[#E8DFC8]/60 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white border border-[#E8DFC8] text-[#002F2A] flex items-center justify-center shadow-2xs">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Infraestructura</p>
                <p className="font-extrabold text-gray-900 text-xs sm:text-sm">
                  {selectedPlan.hospitalCount} hosp. <span className="text-gray-400 font-normal">/</span> {selectedPlan.healthCenterCount} centros
                </p>
              </div>
            </div>

            <div className="h-8 w-px bg-[#E8DFC8] hidden sm:block"></div>

            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white border border-[#E8DFC8] text-[#A57F2C] flex items-center justify-center shadow-2xs">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Población Objetivo</p>
                <p className="font-extrabold text-gray-900 text-xs sm:text-sm">
                  {formatNumber(selectedPlan.beneficiaryPopulation)} <span className="text-gray-500 text-[10px] font-normal">hab.</span>
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
