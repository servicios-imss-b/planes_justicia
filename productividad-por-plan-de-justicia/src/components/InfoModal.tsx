import React from 'react';
import { X, ShieldCheck, Database, Calendar, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="bg-white w-full max-w-2xl rounded-2xl p-6 shadow-2xl border border-gray-100 space-y-5"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-[#002F2A]/10 text-[#002F2A]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">Ficha Metodológica e Información del Tablero</h3>
                  <p className="text-xs text-gray-500">IMSS-BIENESTAR • Planes de Justicia y Productividad</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-gray-600 leading-relaxed max-h-[60vh] overflow-y-auto pr-1">
              
              <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E9E2D5] space-y-1.5">
                <h4 className="font-bold text-[#002F2A] flex items-center gap-1.5 text-xs">
                  <BarChart3 className="w-4 h-4 text-[#A57F2C]" />
                  Objetivo del Tablero
                </h4>
                <p>
                  Monitorear y evaluar el cumplimiento y desempeño de los indicadores clave de productividad hospitalaria
                  (Consulta General, Consulta de Especialidad, Procedimientos Quirúrgicos y Egresos) en las unidades transferidas
                  al modelo IMSS-BIENESTAR en el marco de los Planes de Justicia del Gobierno de México.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/70 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-gray-800">
                    <Database className="w-3.5 h-3.5 text-[#611232]" />
                    Fuente de Información
                  </div>
                  <p className="text-gray-500 text-[11px]">
                    Sistema de Información en Salud (SIS), cubo de egresos y productividad institucional de IMSS-BIENESTAR.
                  </p>
                </div>

                <div className="p-3 rounded-lg border border-gray-100 bg-gray-50/70 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-gray-800">
                    <Calendar className="w-3.5 h-3.5 text-[#002F2A]" />
                    Periodicidad y Cortes
                  </div>
                  <p className="text-gray-500 text-[11px]">
                    Registros históricos 2024 cerrados, avance al corte semestral 2025 y metas proyectadas a 2026.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-gray-900">Despliegue y Portabilidad</h4>
                <p className="text-gray-500 text-[11px]">
                  Esta aplicación está configurada como un cliente estático en React + Vite para ejecutarse en navegadores web modernos y en <strong>GitHub Pages</strong> sin dependencias de servidor.
                </p>
              </div>

            </div>

            <div className="pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-[#002F2A] hover:bg-[#002320] text-white text-xs font-semibold"
              >
                Entendido
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
