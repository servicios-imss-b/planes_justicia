import React, { useState, useRef } from 'react';
import { Download, Table, Maximize2, Minimize2, Check, BarChart2, Info, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import html2canvas from 'html2canvas';

interface ChartCardProps {
  id: string;
  badgeNumber: number;
  title: string;
  subtitle: string;
  unit: string;
  children: React.ReactNode;
  kpiSummary?: { label: string; value: string; detail?: string };
  tableData?: {
    headers: string[];
    rows: (string | number)[][];
  };
  insights?: string[];
}

export const ChartCard: React.FC<ChartCardProps> = ({
  id,
  badgeNumber,
  title,
  subtitle,
  children,
  kpiSummary,
  tableData,
  insights,
}) => {
  const [activeTab, setActiveTab] = useState<'chart' | 'table' | 'insights'>('chart');
  const [isExpanded, setIsExpanded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownloadImage = async () => {
    if (!cardRef.current) return;
    try {
      setDownloading(true);
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        backgroundColor: '#FFFFFF',
        useCORS: true,
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `IMSS_BIENESTAR_${title.replace(/\s+/g, '_')}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error al descargar la gráfica:', err);
    } finally {
      setDownloading(false);
    }
  };

  const handleCopySummary = () => {
    if (!tableData) return;
    const headerStr = tableData.headers.join('\t');
    const rowsStr = tableData.rows.map((r) => r.join('\t')).join('\n');
    const text = `${title} — ${subtitle}\n\n${headerStr}\n${rowsStr}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <div
        id={id}
        ref={cardRef}
        className="bg-white rounded-2xl border border-gray-200/90 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group"
      >
        {/* Card Top Banner with Number and Controls */}
        <div className="p-4 pb-2 border-b border-gray-100 flex items-start justify-between gap-3 bg-gradient-to-r from-gray-50/70 to-white">
          <div className="flex items-start gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-[#002F2A] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
              {badgeNumber}
            </div>
            <div>
              <h3 className="text-base font-bold text-gray-900 tracking-tight leading-snug">
                {title}
              </h3>
              <p className="text-[11px] text-gray-500 font-normal mt-0.5 line-clamp-1">{subtitle}</p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1 shrink-0">
            {/* View Tab Buttons */}
            <div className="flex items-center bg-gray-100/90 rounded-lg p-0.5 border border-gray-200 text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('chart')}
                title="Ver gráfica"
                className={`p-1.5 rounded-md transition-all ${
                  activeTab === 'chart'
                    ? 'bg-white text-[#002F2A] shadow-2xs font-semibold'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <BarChart2 className="w-3.5 h-3.5" />
              </button>

              {tableData && (
                <button
                  type="button"
                  onClick={() => setActiveTab('table')}
                  title="Ver tabla de datos"
                  className={`p-1.5 rounded-md transition-all ${
                    activeTab === 'table'
                      ? 'bg-white text-[#002F2A] shadow-2xs font-semibold'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Table className="w-3.5 h-3.5" />
                </button>
              )}

              {insights && (
                <button
                  type="button"
                  onClick={() => setActiveTab('insights')}
                  title="Ver observaciones técnicas"
                  className={`p-1.5 rounded-md transition-all ${
                    activeTab === 'insights'
                      ? 'bg-white text-[#002F2A] shadow-2xs font-semibold'
                      : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  <Info className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              id={`btn-expand-${id}`}
              onClick={() => setIsExpanded(true)}
              title="Expandir gráfica"
              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-800 transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>

            <button
              id={`btn-download-${id}`}
              onClick={handleDownloadImage}
              disabled={downloading}
              title="Descargar gráfica en PNG"
              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-[#002F2A] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Quick KPI Highlight pill if provided */}
        {kpiSummary && (
          <div className="px-4 py-1.5 bg-[#FAF8F5] border-b border-[#EFE8DC] flex items-center justify-between text-xs">
            <span className="text-[11px] text-gray-600 font-medium">{kpiSummary.label}:</span>
            <span className="font-extrabold text-[#002F2A] text-xs font-mono">{kpiSummary.value}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-4 flex-1 min-h-[300px] flex items-center justify-center relative">
          {activeTab === 'table' && tableData ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full overflow-y-auto max-h-[290px] py-1"
            >
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-gray-700 font-bold">
                    {tableData.headers.map((h, i) => (
                      <th key={i} className="py-2.5 px-3">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {tableData.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-gray-50/80">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-2.5 px-3 text-gray-800 ${
                            cIdx > 0 ? 'font-mono' : 'font-semibold'
                          }`}
                        >
                          {typeof cell === 'number'
                            ? new Intl.NumberFormat('es-MX').format(cell)
                            : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="mt-3 flex items-center justify-between pt-2 border-t border-gray-100">
                <span className="text-[10px] text-gray-400">Datos oficiales consolidados IMSS-BIENESTAR</span>
                <button
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1 text-xs text-[#002F2A] hover:underline font-semibold"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copiado
                    </>
                  ) : (
                    <>Copiar datos</>
                  )}
                </button>
              </div>
            </motion.div>
          ) : activeTab === 'insights' && insights ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-full overflow-y-auto max-h-[290px] p-2 space-y-2 text-xs text-gray-700"
            >
              <h4 className="font-bold text-[#002F2A] text-xs">Observaciones Técnicas y Plan de Acción:</h4>
              <ul className="space-y-1.5">
                {insights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100">
                    <ChevronRight className="w-3.5 h-3.5 text-[#A57F2C] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : (
            <div className="w-full h-full flex items-center justify-center">{children}</div>
          )}
        </div>
      </div>

      {/* Expanded Modal View */}
      <AnimatePresence>
        {isExpanded && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white w-full max-w-4xl rounded-2xl p-6 shadow-2xl border border-gray-100 max-h-[90vh] flex flex-col"
            >
              <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#002F2A] text-white flex items-center justify-center font-bold text-sm">
                    {badgeNumber}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{title}</h3>
                    <p className="text-sm text-gray-500">{subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleDownloadImage}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#002F2A] text-white text-xs font-semibold hover:bg-[#002320]"
                  >
                    <Download className="w-3.5 h-3.5 text-[#A57F2C]" />
                    Descargar PNG
                  </button>
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
                  >
                    <Minimize2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="py-6 flex-1 flex items-center justify-center min-h-[420px]">
                <div className="w-full h-[400px]">{children}</div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
