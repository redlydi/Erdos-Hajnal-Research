#!/usr/bin/env python3
"""Run every R2-03 Fraction verification script."""
from __future__ import annotations

import runpy
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPTS = [
    "verify_multishore_and_prices.py",
    "verify_small_graph_bills.py",
    "verify_quotient_entropy_budget.py",
    "verify_stage2_price_barrier.py",
    "verify_stage2_modular_width.py",
]


def main() -> None:
    for name in SCRIPTS:
        print(f"=== {name} ===")
        runpy.run_path(str(HERE / name), run_name="__main__")
    print("ALL R2-03 SCRIPTS COMPLETED")


if __name__ == "__main__":
    main()
