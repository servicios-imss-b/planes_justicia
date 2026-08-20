import React, { useState, useRef, useEffect } from 'react';
import { Search, Compass, ChevronDown, Check } from 'lucide-react';
import { JusticePlanInfo } from '../types';

interface JusticePlanSearchProps {
  selectedPlan: JusticePlanInfo;
  onSelectPlan: (name: string) => void;
  filteredPlans: string[];
  allPlans: Record<string, JusticePlanInfo>;
  searchTerm: string;
  onSearchChange: (term: string) => void;
  label?: string;
  helperText?: string;
  placeholder?: string;
  activeLabel?: string;
  emptyText?: string;
}

export const JusticePlanSearch: React.FC<JusticePlanSearchProps> = ({
  selectedPlan,
  onSelectPlan,
  filteredPlans,
  allPlans,
  searchTerm,
  onSearchChange,
  label = 'Plan de Justicia:',
  helperText = 'Selecciona o busca un plan',
  placeholder = 'Buscar por Plan de Justicia...',
  activeLabel = 'Plan Activo',
  emptyText = 'No se encontraron Planes de Justicia',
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
                <label htmlFor="productivity-search-input" className="text-sm font-bold text-gray-900 tracking-tight block">
                  {label}
                </label>
                <span className="text-[11px] text-gray-500 hidden sm:inline">{helperText}</span>
              </div>
            </div>

            {/* Input and Dropdown */}
            <div ref={dropdownRef} className="relative flex-1">
              <div className="relative">
                <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="productivity-search-input"
                  type="text"
                  placeholder={placeholder}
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
                    filteredPlans.slice(0, 100).map((name) => {
                      const plan = allPlans[name];
                      const isSelected = selectedPlan.id === name;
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
                            </div>
                            <p className="text-[11px] text-gray-500 line-clamp-1 font-normal">{name}</p>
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
                      {emptyText} con "<span className="font-semibold text-gray-800">{searchTerm}</span>"
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Selected Plan Details Card */}
        <div className="bg-gradient-to-br from-[#FAF8F5] via-white to-[#F6F2EB] border border-[#E8DFC8] rounded-2xl p-4 shadow-2xs">
          
          {/* Plan Info */}
          <div className="space-y-1.5 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] uppercase font-black tracking-wider text-[#611232] bg-[#611232]/10 px-2 py-0.5 rounded">
                {activeLabel}
              </span>
              <h2 className="text-base sm:text-lg font-black text-[#002F2A] tracking-tight">
                {selectedPlan.planName}
              </h2>
            </div>
            
          </div>


        </div>

      </div>
    </section>
  );
};
