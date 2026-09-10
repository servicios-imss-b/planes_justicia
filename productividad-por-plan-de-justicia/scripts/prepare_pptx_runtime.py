from pathlib import Path
from shutil import copy2


PROJECT_DIR = Path(__file__).resolve().parents[1]
REPO_DIR = PROJECT_DIR.parent
PYTHON_DIR = REPO_DIR / "python"
OUTPUT_DIR = PYTHON_DIR / "pages" / "pptx-runtime"

FILES = {
    PYTHON_DIR / "crear_pptx.py": "crear_pptx.py",
    PYTHON_DIR / "data" / "master_presentacion.pptx": "master_presentacion.pptx",
    PYTHON_DIR / "data" / "Cubos_completos_2020_2025.parquet": "Cubos_completos_2020_2025.parquet",
    PYTHON_DIR / "data" / "procedimientos_personas.parquet": "procedimientos_personas.parquet",
    PYTHON_DIR / "data" / "clues_info.parquet": "clues_info.parquet",
    PYTHON_DIR / "data" / "metas.parquet": "metas.parquet",
    PYTHON_DIR / "data" / "cubos_completos_plan_justicia.xlsx": "cubos_completos_plan_justicia.xlsx",
    PYTHON_DIR / "data" / "metas_planes_justicia.xlsx": "metas_planes_justicia.xlsx",
    PYTHON_DIR / "data" / "procedimientos_personas_plan_justicia.xlsx": "procedimientos_personas_plan_justicia.xlsx",
}


OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
for source, name in FILES.items():
    copy2(source, OUTPUT_DIR / name)

print(f"Recursos PPTX preparados en {OUTPUT_DIR}")