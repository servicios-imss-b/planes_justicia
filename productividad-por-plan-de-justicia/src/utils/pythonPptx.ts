const API_URL = ['localhost', '127.0.0.1'].includes(window.location.hostname)
  ? '/api'
  : 'https://planes-justicia-servicios-imss-b-pptx.onrender.com';

export async function downloadPythonPPTX(identifier: string, source: 'plans' | 'clues' = 'plans'): Promise<void> {
  const safeName = identifier.replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'reporte';
  const url = source === 'clues'
    ? `${API_URL}/clues/pptx?clues=${encodeURIComponent(identifier)}`
    : `${API_URL}/pptx?plan=${encodeURIComponent(identifier)}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`No fue posible generar la presentación (${response.status})`);

  const blobUrl = URL.createObjectURL(await response.blob());
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = `productividad_${safeName}.pptx`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(blobUrl);
}