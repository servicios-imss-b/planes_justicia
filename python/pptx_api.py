from __future__ import annotations

import io
import importlib.util
import re
from functools import lru_cache
from pathlib import Path
from urllib.parse import quote

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response, StreamingResponse
from pydantic import BaseModel

from crear_pptx import crear_reporte_productividad
from data_io import (
    cargar_clues_info,
    cargar_metas_clues,
    consultar_datos,
    opciones_selector_clues,
    procedimientos_personas_filtrado,
)


app = FastAPI(title="Planes de Justicia PPTX API")
NATIONAL_NAME = "NACIONAL-PLANES DE JUSTICIA"
CLUES_SERVICES_PATH = Path(__file__).parent / "python-clues" / "services.py"
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:8502",
        "http://127.0.0.1:8502",
        "https://servicios-imss-b.github.io",
    ],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


class ReportRequest(BaseModel):
    plan: str


@lru_cache(maxsize=1)
def _clues_services():
    spec = importlib.util.spec_from_file_location("clues_services", CLUES_SERVICES_PATH)
    if spec is None or spec.loader is None:
        raise RuntimeError("No fue posible cargar services.py de CLUES")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/clues/choices")
def clues_choices() -> list[dict]:
    choices = _clues_services().cargar_choices()
    return choices[["value", "label"]].fillna("").to_dict(orient="records")


@app.get("/clues/consulta")
def clues_consulta(clues: str) -> dict:
    return _clues_services().consultar_clues(clues.strip())


@app.get("/clues/pptx")
def clues_pptx(clues: str) -> Response:
    clue = clues.strip()
    content = _clues_services().generar_pptx_bytes(clue)
    safe_name = re.sub(r"[^A-Za-z0-9_-]+", "_", clue).strip("_") or "clues"
    return Response(
        content,
        media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
        headers={"Content-Disposition": f'attachment; filename="productividad_{safe_name}.pptx"'},
    )


def _generate_pptx(plan: str) -> StreamingResponse:
    valid_plans = set(opciones_selector_clues().values())
    valid_plans.discard("NACIONAL")
    valid_plans.add(NATIONAL_NAME)
    if plan not in valid_plans:
        raise HTTPException(status_code=404, detail="Plan de Justicia no encontrado")

    internal_plan = "NACIONAL" if plan == NATIONAL_NAME else plan
    historical = consultar_datos(internal_plan)
    if historical.empty:
        raise HTTPException(status_code=404, detail="El plan no tiene datos de productividad")

    presentation = crear_reporte_productividad(
        codigo_clues=internal_plan,
        clues_info=cargar_clues_info(),
        metas=cargar_metas_clues(),
        historicos=historical,
        procedimientos_personas=procedimientos_personas_filtrado(internal_plan),
    )
    output = io.BytesIO()
    presentation.save(output)
    output.seek(0)

    safe_name = re.sub(r"[^A-Za-z0-9_-]+", "_", plan).strip("_") or "reporte"
    utf8_name = quote(f"productividad_{plan}.pptx")
    headers = {
        "Content-Disposition": (
            f'attachment; filename="productividad_{safe_name}.pptx"; '
            f"filename*=UTF-8''{utf8_name}"
        ),
    }
    return StreamingResponse(
        output,
        media_type="application/vnd.openxmlformats-officedocument.presentationml.presentation",
        headers=headers,
    )


@app.get("/pptx")
def download_pptx(plan: str) -> StreamingResponse:
    return _generate_pptx(plan)


@app.post("/pptx")
def generate_pptx(request: ReportRequest) -> StreamingResponse:
    return _generate_pptx(request.plan)