import React from 'react';
import { Activity, ShieldCheck, FileSpreadsheet, Sparkles } from 'lucide-react';

interface HeaderProps {
  lastUpdated?: string;
  onOpenInfo?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ lastUpdated = "Corte: 1er Semestre 2025 / Meta 2026", onOpenInfo }) => {
  return (
    <header className="bg-[#002F2A] text-white shadow-sm border-b border-[#001f1c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        
        {/* Brand & Titles */}
        <div className="flex items-center gap-3.5">
          {/* Institutional Icon badge */}
          <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5 text-[#A57F2C]" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-tight">
                Productividad por Plan de Justicia
              </h1>
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[10px] font-semibold bg-[#A57F2C]/30 text-[#f5dfaa] border border-[#A57F2C]/40">
                Plan Nacional
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-300 font-medium tracking-wider">
              <span className="font-semibold text-[#D8CFBC]">IMSS-BIENESTAR</span>
              <span>•</span>
              <span className="text-gray-300 hidden sm:inline">Servicios Públicos de Salud</span>
            </div>
          </div>
        </div>

        {/* Right side metadata badge */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium text-gray-200 text-[11px] sm:text-xs">{lastUpdated}</span>
          </div>

          {onOpenInfo && (
            <button
              onClick={onOpenInfo}
              title="Información metodológica"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-200 transition-colors text-xs flex items-center gap-1"
            >
              <ShieldCheck className="w-4 h-4 text-[#A57F2C]" />
              <span className="hidden lg:inline text-[11px]">Metodología</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
