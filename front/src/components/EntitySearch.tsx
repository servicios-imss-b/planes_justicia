import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Building2, Users, ChevronDown, Check, Sparkles } from 'lucide-react';
import { EntityInfo } from '../types';

interface EntitySearchProps {
  selectedEntity: EntityInfo;
  onSelectEntity: (name: string) => void;
  filteredEntities: string[];
  allEntities: Record<string, EntityInfo>;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  activeRegion: string;
  onRegionChange: (region: string) => void;
  regions: string[];
}

export const EntitySearch: React.FC<EntitySearchProps> = ({
  selectedEntity,
  onSelectEntity,
  filteredEntities,
  allEntities,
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

  return (
    <section className="bg-white border-b border-gray-200/80 shadow-2xs py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-3.5">
        
        {/* Top row: Label + Search Bar + Region Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          
          {/* Label and Search Input */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 max-w-2xl">
            <div className="flex items-center gap-1.5 shrink-0">
              <MapPin className="w-4 h-4 text-[#A57F2C]" />
              <label htmlFor="entity-search-input" className="text-sm font-bold text-gray-800 tracking-tight">
                Entidad federativa:
              </label>
            </div>

            {/* Autocomplete Input Container */}
            <div ref={dropdownRef} className="relative flex-1">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="entity-search-input"
                  type="text"
                  placeholder="Buscar entidad federativa..."
                  value={searchTerm}
                  onFocus={() => setIsOpen(true)}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    setIsOpen(true);
                  }}
                  className="w-full pl-9.5 pr-10 py-2 text-sm bg-gray-50/80 hover:bg-gray-50 focus:bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-hidden focus:ring-2 focus:ring-[#002F2A] focus:border-transparent transition-all shadow-2xs"
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(!isOpen)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 rounded"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>

              {/* Autocomplete Results Dropdown */}
              {isOpen && (
                <div className="absolute z-40 mt-1.5 w-full bg-white rounded-xl shadow-xl border border-gray-200 max-h-72 overflow-y-auto divide-y divide-gray-100 py-1">
                  {filteredEntities.length > 0 ? (
                    filteredEntities.map((name) => {
                      const entity = allEntities[name];
                      const isSelected = selectedEntity.name === name;
                      return (
                        <button
                          key={name}
                          type="button"
                          onClick={() => {
                            onSelectEntity(name);
                            onSearchChange('');
                            setIsOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-xs flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'bg-[#002F2A]/10 text-[#002F2A] font-bold'
                              : 'hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-gray-900">{name}</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500 font-medium">
                              Región {entity.region}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[11px] text-gray-500 hidden sm:inline">
                              {entity.hospitalCount} hospitales
                            </span>
                            {isSelected && <Check className="w-4 h-4 text-[#002F2A]" />}
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="px-4 py-4 text-center text-xs text-gray-500">
                      No se encontraron entidades con "<span className="font-semibold">{searchTerm}</span>"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Quick Region Filter Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <span className="text-[11px] font-medium text-gray-400 shrink-0 mr-1">Región:</span>
            {regions.map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => onRegionChange(reg)}
                className={`text-xs px-2.5 py-1 rounded-full whitespace-nowrap font-medium transition-all ${
                  activeRegion === reg
                    ? 'bg-[#002F2A] text-white shadow-2xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200/80'
                }`}
              >
                {reg}
              </button>
            ))}
          </div>

        </div>

        {/* Selected Entity Summary Banner */}
        <div className="bg-[#FAF8F5] border border-[#E9E2D5] rounded-xl p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          
          {/* Left: Entity Name + Plan de Justicia */}
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs uppercase font-bold tracking-wider text-[#611232]">Entidad seleccionada:</span>
              <span className="text-base font-extrabold text-[#002F2A]">{selectedEntity.name}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#002F2A]/10 text-[#002F2A] font-semibold text-[11px]">
                {selectedEntity.shortName}
              </span>
            </div>
            <p className="text-gray-600 font-medium text-[11px] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#A57F2C] shrink-0" />
              <span>{selectedEntity.planJusticia}</span>
            </p>
          </div>

          {/* Right: Infrastructure KPIs */}
          <div className="flex items-center gap-4 border-t md:border-t-0 pt-2 md:pt-0 border-gray-200">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-white border border-gray-200 text-[#002F2A]">
                <Building2 className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-semibold">Unidades Médicas</p>
                <p className="font-bold text-gray-900 text-xs">
                  {selectedEntity.hospitalCount} hosp. / {selectedEntity.healthCenterCount} centros
                </p>
              </div>
            </div>

            <div className="h-7 w-px bg-gray-300 hidden sm:block"></div>

            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-white border border-gray-200 text-[#A57F2C]">
                <Users className="w-3.5 h-3.5" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase font-semibold">Población sin seguridad social</p>
                <p className="font-bold text-gray-900 text-xs">
                  {formatNumber(selectedEntity.beneficiaryPopulation)} hab.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
