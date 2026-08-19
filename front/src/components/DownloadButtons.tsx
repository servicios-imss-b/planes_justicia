import React, { useState } from 'react';
import { Presentation, Download, FileSpreadsheet, Check, Loader2 } from 'lucide-react';
import { JusticePlanInfo } from '../types';
import { generatePPTX } from '../utils/pptxExport';
import { downloadDashboardImage, exportEntityDataCSV } from '../utils/downloadChart';

interface DownloadButtonsProps {
  entity: JusticePlanInfo;
  dashboardElementId?: string;
}

export const DownloadButtons: React.FC<DownloadButtonsProps> = ({
  entity,
  dashboardElementId = 'dashboard-charts-container',
}) => {
  const [loadingPPTX, setLoadingPPTX] = useState(false);
  const [loadingImg, setLoadingImg] = useState(false);
  const [loadingCSV, setLoadingCSV] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const showSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3500);
  };

  const handleDownloadPPTX = async () => {
    try {
      setLoadingPPTX(true);
      await generatePPTX(entity);
      showSuccess(`Presentación PPTX descargada: ${entity.shortTitle}`);
    } catch (err) {
      console.error('Error al generar PPTX:', err);
    } finally {
      setLoadingPPTX(false);
    }
  };

  const handleDownloadChart = async () => {
    try {
      setLoadingImg(true);
      await downloadDashboardImage(dashboardElementId, entity.shortTitle);
      showSuccess(`Tablero de gráficas descargado en PNG (${entity.shortTitle})`);
    } catch (err) {
      console.error('Error al descargar imagen:', err);
    } finally {
      setLoadingImg(false);
    }
  };

  const handleDownloadCSV = () => {
    try {
      setLoadingCSV(true);
      exportEntityDataCSV(entity);
      showSuccess(`Datos CSV exportados: ${entity.shortTitle}`);
    } catch (err) {
      console.error('Error al exportar CSV:', err);
    } finally {
      setTimeout(() => setLoadingCSV(false), 500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3 pt-4 pb-8">
      
      {/* Primary Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3.5 w-full sm:w-auto">
        
        {/* Button 1: PPTX (#002F2A) */}
        <button
          id="btn-download-pptx"
          type="button"
          onClick={handleDownloadPPTX}
          disabled={loadingPPTX}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#002F2A] hover:bg-[#00201D] active:bg-[#001715] text-white text-sm font-bold shadow-sm hover:shadow-md transition-all duration-150 disabled:opacity-75 cursor-pointer"
        >
          {loadingPPTX ? (
            <Loader2 className="w-4 h-4 animate-spin text-[#A57F2C]" />
          ) : (
            <Presentation className="w-4 h-4 text-[#A57F2C]" />
          )}
          <span>{loadingPPTX ? 'Generando presentación...' : 'Descargar presentación PPTX'}</span>
        </button>

        {/* Button 2: Download Chart PNG (#611232) */}
        <button
          id="btn-download-charts"
          type="button"
          onClick={handleDownloadChart}
          disabled={loadingImg}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#611232] hover:bg-[#4E0E28] active:bg-[#3D0A1E] text-white text-sm font-bold shadow-sm hover:shadow-md transition-all duration-150 disabled:opacity-75 cursor-pointer"
        >
          {loadingImg ? (
            <Loader2 className="w-4 h-4 animate-spin text-[#D8CFBC]" />
          ) : (
            <Download className="w-4 h-4 text-[#D8CFBC]" />
          )}
          <span>{loadingImg ? 'Generando imagen PNG...' : 'Descargar gráfica de datos'}</span>
        </button>

        {/* Tertiary Button: CSV Export */}
        <button
          id="btn-download-csv"
          type="button"
          onClick={handleDownloadCSV}
          disabled={loadingCSV}
          title="Exportar archivo CSV con los 4 indicadores"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4.5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200/80 active:bg-gray-300 text-gray-700 text-xs font-bold border border-gray-200 transition-all cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
          <span>Exportar CSV</span>
        </button>

      </div>

      {/* Success Notification Banner */}
      {successMsg && (
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium animate-in fade-in slide-in-from-bottom-2 duration-200">
          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* Institutional caption */}
      <p className="text-[11px] text-gray-400 text-center max-w-md">
        Información oficial para el seguimiento de metas de salud en los Planes de Justicia.
      </p>

    </div>
  );
};
