"""JSON output helpers."""
from __future__ import annotations

import json
from pathlib import Path

from .exact import jsonable

ROOT = Path(__file__).resolve().parents[1]
OUTPUTS = ROOT / "outputs"


def write_json(name: str, payload: dict) -> Path:
    OUTPUTS.mkdir(parents=True, exist_ok=True)
    path = OUTPUTS / name
    path.write_text(json.dumps(jsonable(payload), indent=2, sort_keys=True) + "\n")
    return path
