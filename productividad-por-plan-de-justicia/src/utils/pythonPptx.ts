const API_URL = '/api';
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.js';
const RUNTIME_DIR = 'pptx-runtime';

interface PyodideRuntime {
  FS: { writeFile(path: string, data: Uint8Array | string): void; readFile(path: string): Uint8Array };
  loadPackage(packages: string[]): Promise<void>;
  runPythonAsync(code: string): Promise<unknown>;
  globals: { set(name: string, value: string): void };
}

declare global {
  interface Window {
    loadPyodide?: () => Promise<PyodideRuntime>;
  }
}

let pyodidePromise: Promise<PyodideRuntime> | null = null;

async function fetchBytes(path: string): Promise<Uint8Array> {
  const response = await fetch(new URL(`${RUNTIME_DIR}/${path}`, document.baseURI));
  if (!response.ok) throw new Error(`No fue posible cargar ${path} (${response.status})`);
  return new Uint8Array(await response.arrayBuffer());
}

async function loadPyodideRuntime(): Promise<PyodideRuntime> {
  if (pyodidePromise) return pyodidePromise;
  pyodidePromise = (async () => {
    if (!window.loadPyodide) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = PYODIDE_URL;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('No fue posible cargar Python en el navegador'));
        document.head.appendChild(script);
      });
    }
    if (!window.loadPyodide) throw new Error('Python no está disponible en el navegador');
    const pyodide = await window.loadPyodide();
    await pyodide.loadPackage(['micropip', 'pandas', 'numpy', 'pillow', 'lxml', 'pyarrow']);
    await pyodide.runPythonAsync("import micropip\nawait micropip.install(['python-pptx==1.0.2', 'openpyxl>=3.1'])");

    const files = [
      'crear_pptx.py',
      'master_presentacion.pptx',
      'Cubos_completos_2020_2025.parquet',
      'procedimientos_personas.parquet',
      'clues_info.parquet',
      'metas.parquet',
      'cubos_completos_plan_justicia.xlsx',
      'metas_planes_justicia.xlsx',
      'procedimientos_personas_plan_justicia.xlsx',
    ];
    const contents = await Promise.all(files.map(fetchBytes));
    files.forEach((file, index) => pyodide.FS.writeFile(`/tmp/${file}`, contents[index]));
    return pyodide;
  })();
  return pyodidePromise;
}

const GENERATE_PPTX = String.raw`
import io
import sys
import pandas as pd
sys.path.insert(0, "/tmp")
from crear_pptx import crear_reporte_productividad

if source == "clues":
    clues_info_raw = pd.read_parquet("/tmp/clues_info.parquet")
    related = clues_info_raw.loc[clues_info_raw["clues_imb"] == identifier, "clues_ssa_y_sme"]
    clues_ids = [identifier]
    if not related.empty and pd.notna(related.iloc[0]) and str(related.iloc[0]) != identifier:
        clues_ids.append(str(related.iloc[0]))

    raw = pd.read_parquet("/tmp/Cubos_completos_2020_2025.parquet")
    raw = raw[raw["clues"].astype(str).isin(clues_ids) & raw["fecha"].notna()]
    historicos = (raw.groupby("fecha", as_index=False)
        .agg(consulta_total=("consultas_totales", "sum"),
             consulta_general=("consultas_generales", "sum"),
             consulta_especialidad=("consultas_de_especialidad", "sum"),
             procedimientos_qx=("procedimientos_quirurgicos", "sum"),
             egresos=("egresos", "sum"))
        .sort_values("fecha"))

    personas_raw = pd.read_parquet("/tmp/procedimientos_personas.parquet")
    procedimientos_personas = (personas_raw[personas_raw["id"].astype(str) == identifier]
        [["anio_insert", "tipo_procedimiento", "procedimientos", "personas"]]
        .rename(columns={"anio_insert": "fecha"}))
    clues_info = clues_info_raw.copy()
    clues_info["clues"] = clues_info["clues_imb"]
    clues_info["id"] = clues_info["clues_imb"]
    clues_info["nombre"] = clues_info["nombre_de_la_unidad"]
    metas = pd.read_parquet("/tmp/metas.parquet").rename(columns={"clues_imb": "clues"})
    codigo = identifier
else:
    codigo = "NACIONAL" if identifier == "NACIONAL-PLANES DE JUSTICIA" else identifier
    raw = pd.read_excel("/tmp/cubos_completos_plan_justicia.xlsx")
    raw["fecha"] = pd.to_datetime(raw["fecha"])
    if codigo != "NACIONAL":
        raw = raw[raw["plan de justicia"] == codigo]
    historicos = (raw[raw["fecha"].notna()].groupby("fecha", as_index=False)
        .agg(consulta_total=("consultas_totales", "sum"),
             consulta_general=("consultas_generales", "sum"),
             consulta_especialidad=("consultas_de_especialidad", "sum"),
             procedimientos_qx=("procedimientos_quirurgicos", "sum"),
             egresos=("egresos", "sum"))
        .sort_values("fecha"))
    metas_raw = pd.read_excel("/tmp/metas_planes_justicia.xlsx")
    clues_info = metas_raw[["clues_imb", "entidad", "categoria_gerencial", "estatus_de_operacion", "nombre_de_la_unidad", "nivel_atencion"]].rename(columns={"clues_imb": "clues", "nombre_de_la_unidad": "nombre"})
    clues_info["id"] = clues_info["clues"]
    metas = metas_raw[["clues_imb", "meta_general_anual", "meta_especialidad_anual", "meta_cirugia_anual", "meta_egresos_anual"]].rename(columns={"clues_imb": "clues"})
    personas_raw = pd.read_excel("/tmp/procedimientos_personas_plan_justicia.xlsx").dropna(subset=["anio_insert", "tipo_procedimiento"])
    if codigo != "NACIONAL":
        personas_raw = personas_raw[personas_raw["id"] == codigo]
    procedimientos_personas = (personas_raw.groupby(["anio_insert", "tipo_procedimiento"], as_index=False)
        .agg(procedimientos=("procedimientos", "sum"), personas=("personas", "sum"))
        .rename(columns={"anio_insert": "fecha"}))

presentation = crear_reporte_productividad(
    codigo_clues=codigo,
    clues_info=clues_info,
    metas=metas,
    historicos=historicos,
    procedimientos_personas=procedimientos_personas,
    ruta_master="/tmp/master_presentacion.pptx",
)
presentation.save("/tmp/productividad.pptx")
`;

async function generateBrowserPPTX(identifier: string, source: 'plans' | 'clues'): Promise<Blob> {
  const pyodide = await loadPyodideRuntime();
  pyodide.globals.set('identifier', identifier);
  pyodide.globals.set('source', source);
  await pyodide.runPythonAsync(GENERATE_PPTX);
  const bytes = pyodide.FS.readFile('/tmp/productividad.pptx');
  return new Blob([bytes], {
    type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  });
}

export async function downloadPythonPPTX(identifier: string, source: 'plans' | 'clues' = 'plans'): Promise<void> {
  const safeName = identifier.replace(/[^A-Za-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'reporte';
  let blob: Blob;
  if (!import.meta.env.PROD) {
    const url = source === 'clues'
      ? `${API_URL}/clues/pptx?clues=${encodeURIComponent(identifier)}`
      : `${API_URL}/pptx?plan=${encodeURIComponent(identifier)}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`No fue posible generar la presentación (${response.status})`);
    blob = await response.blob();
  } else {
    blob = await generateBrowserPPTX(identifier, source);
  }

  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = `productividad_${safeName}.pptx`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(blobUrl);
}