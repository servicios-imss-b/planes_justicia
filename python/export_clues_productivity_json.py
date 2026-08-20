from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

import pandas as pd


DATA_DIR = Path(__file__).parent / "data"
OUTPUT_PATH = Path(__file__).parent / "pages" / "data" / "clues-productivity.json"
YEARS = [2024, 2025, 2026]
METRICS = {
    "consulta_general": ("general", "consultas_generales", "meta_general_anual"),
    "consulta_especialidad": ("especialidad", "consultas_de_especialidad", "meta_especialidad_anual"),
    "procedimientos_qx": ("qx", "procedimientos_quirurgicos", "meta_cirugia_anual"),
    "egresos": ("egresos", "egresos", "meta_egresos_anual"),
}


def _integer(value) -> int:
    return int(value) if pd.notna(value) else 0


def build_export() -> dict:
    choices = (
        pd.read_parquet(DATA_DIR / "choices_etiquetas.parquet")[["value", "label"]]
        .dropna(subset=["value", "label"])
        .drop_duplicates(subset=["value"], keep="first")
    )
    clues_info = pd.read_parquet(DATA_DIR / "clues_info.parquet")
    persons = pd.read_parquet(DATA_DIR / "procedimientos_personas.parquet")
    goals = pd.read_parquet(DATA_DIR / "metas.parquet")
    history = pd.read_parquet(DATA_DIR / "Cubos_completos_2020_2025.parquet")

    persons["anio"] = pd.to_numeric(persons["anio_insert"], errors="coerce")
    persons_annual = (
        persons[persons["anio"].isin(YEARS)]
        .groupby(["id", "anio", "tipo_procedimiento"], as_index=False)["procedimientos"]
        .sum()
    )
    person_lookup = {
        (str(row.id), int(row.anio), str(row.tipo_procedimiento)): _integer(row.procedimientos)
        for row in persons_annual.itertuples()
    }

    history["fecha_dt"] = pd.to_datetime(history["fecha"], errors="coerce")
    history["anio_num"] = history["fecha_dt"].dt.year
    history_annual = (
        history[history["anio_num"].isin(YEARS)]
        .groupby(["clues", "anio_num"], as_index=False)
        .agg({source: "sum" for _, source, _ in METRICS.values()})
    )
    history_lookup = {
        (str(row.clues), int(row.anio_num)): row
        for row in history_annual.itertuples()
    }
    cutoff_lookup = (
        history.dropna(subset=["fecha_dt"])
        .groupby("clues")["fecha_dt"]
        .max()
        .dt.strftime("%Y-%m-%d")
        .to_dict()
    )

    goal_columns = [goal_column for _, _, goal_column in METRICS.values()]
    goal_rows = (
        goals.groupby("clues_imb", as_index=False)[goal_columns]
        .sum()
        .set_index("clues_imb")
        .to_dict(orient="index")
    )
    related = (
        clues_info.drop_duplicates(subset=["clues_imb"], keep="first")
        .set_index("clues_imb")["clues_ssa_y_sme"]
        .to_dict()
    )
    entities = {}

    for choice in choices.itertuples(index=False):
        identifier = str(choice.value)
        related_identifier = related.get(identifier)
        history_ids = [identifier]
        if pd.notna(related_identifier) and str(related_identifier) != identifier:
            history_ids.append(str(related_identifier))

        goal_row = goal_rows.get(identifier, {})
        charts = {}
        for key, (person_type, history_column, goal_column) in METRICS.items():
            advances = [person_lookup.get((identifier, year, person_type), 0) for year in YEARS]
            totals = []
            for year in YEARS:
                annual_total = sum(
                    _integer(getattr(history_lookup.get((history_id, year)), history_column, 0))
                    for history_id in history_ids
                )
                if year == 2026:
                    goal = _integer(goal_row.get(goal_column, 0))
                    annual_total = goal if goal > 0 else annual_total
                totals.append(annual_total)
            charts[key] = {"advance": advances, "total": totals}

        dates = [cutoff_lookup.get(history_id) for history_id in history_ids]
        dates = [date for date in dates if date]
        entities[identifier] = {
            "cutoffDate": max(dates) if dates else None,
            "charts": charts,
        }

    return {
        "generatedAt": datetime.now().astimezone().isoformat(timespec="seconds"),
        "choices": choices.to_dict(orient="records"),
        "entities": entities,
    }


if __name__ == "__main__":
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(
        json.dumps(build_export(), ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"Generated {OUTPUT_PATH}")