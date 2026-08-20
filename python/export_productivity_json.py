from __future__ import annotations

import json
from datetime import datetime
from pathlib import Path

import pandas as pd

from data_io import cargar_cubos, cargar_metas_clues


OUTPUT_PATH = Path(__file__).parent / "pages" / "data" / "productivity-data.json"
NATIONAL_NAME = "NACIONAL-PLANES DE JUSTICIA"
YEARS = [2024, 2025, 2026]
INDICATORS = {
    "consulta_general": ("Consulta general", "meta_general_anual", "consultas"),
    "consulta_especialidad": ("Consulta de especialidad", "meta_especialidad_anual", "consultas"),
    "procedimientos_qx": ("Procedimientos quirúrgicos", "meta_cirugia_anual", "procedimientos"),
    "egresos": ("Egresos", "meta_egresos_anual", "egresos"),
}


def _number(value: float) -> int | float:
    value = float(value)
    return int(value) if value.is_integer() else value


def _chart_data(
    data: pd.DataFrame,
    goals: pd.DataFrame,
    metric: str,
    goal_column: str,
    title: str,
    unit: str,
) -> dict:
    cutoff = data["fecha"].max()
    annual = data.assign(anio=data["fecha"].dt.year).groupby("anio")[metric].sum()
    has_2026 = bool((data.loc[data["fecha"].dt.year == 2026, metric] > 0).any())

    advances = []
    totals = []
    pending = []
    percentages = []

    for year in YEARS:
        try:
            year_cutoff = pd.Timestamp(year=year, month=cutoff.month, day=cutoff.day)
        except ValueError:
            year_cutoff = pd.Timestamp(year=year, month=cutoff.month, day=1) + pd.offsets.MonthEnd(0)

        year_rows = data[data["fecha"].dt.year == year]
        advance = float(year_rows.loc[year_rows["fecha"] <= year_cutoff, metric].sum())
        total = float(annual.get(year, 0))

        if year == 2026 and has_2026:
            total = float(pd.to_numeric(goals[goal_column], errors="coerce").fillna(0).sum())

        advances.append(_number(advance))
        totals.append(_number(total))
        pending.append(_number(max(total - advance, 0)))
        percentages.append(round(advance / total * 100) if total > 0 else 0)

    return {
        "title": title,
        "unit": unit,
        "years": [str(year) for year in YEARS],
        "advance": advances,
        "pending": pending,
        "total": totals,
        "percentage": percentages,
    }


def build_export() -> dict:
    cubes = cargar_cubos().copy()
    cubes = cubes[cubes["fecha"].notna()]
    cubes = cubes.rename(columns={
        "consultas_generales": "consulta_general",
        "consultas_de_especialidad": "consulta_especialidad",
        "procedimientos_quirurgicos": "procedimientos_qx",
    })
    goals = cargar_metas_clues()
    plan_names = sorted(set(cubes["plan de justicia"].dropna()) | set(goals["clues"].dropna()))

    plans = []
    for plan_name in [NATIONAL_NAME, *plan_names]:
        is_national = plan_name == NATIONAL_NAME
        plan_data = cubes if is_national else cubes[cubes["plan de justicia"] == plan_name]
        plan_goals = goals if is_national else goals[goals["clues"] == plan_name]
        if plan_data.empty:
            continue

        grouped = (
            plan_data.groupby("fecha", as_index=False)
            .agg({metric: "sum" for metric in INDICATORS})
            .sort_values("fecha")
        )
        charts = {
            metric: _chart_data(grouped, plan_goals, metric, goal_column, title, unit)
            for metric, (title, goal_column, unit) in INDICATORS.items()
        }
        plans.append({
            "id": plan_name,
            "name": plan_name,
            "cutoffDate": grouped["fecha"].max().date().isoformat(),
            "charts": charts,
        })

    return {
        "generatedAt": datetime.now().astimezone().isoformat(timespec="seconds"),
        "plans": plans,
    }


if __name__ == "__main__":
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(
        json.dumps(build_export(), ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(f"Generated {OUTPUT_PATH}")