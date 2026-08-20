const API_URL = '/api';

export async function downloadPythonPPTX(identifier: string, source: 'plans' | 'clues' = 'plans'): Promise<void> {
  const link = document.createElement('a');
  link.href = source === 'clues'
    ? `${API_URL}/clues/pptx?clues=${encodeURIComponent(identifier)}`
    : `${API_URL}/pptx?plan=${encodeURIComponent(identifier)}`;
  document.body.appendChild(link);
  link.click();
  link.remove();
}