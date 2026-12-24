#!/usr/bin/env python3
"""Run every exact Fraction checker.  Exit 0 only if all pass."""
from __future__ import annotations

import runpy
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPTS = [
    "check_01_multishore_identity.py",
    "check_02_barriers_theta_kl.py",
    "check_03_constants_hall_dual.py",
    "check_04_curvature_criterion.py",
    "check_05_coverage_obstruction.py",
    "check_06_r152_and_rank_payments.py",
]


def main() -> int:
    sys.path.insert(0, str(HERE))
    for name in SCRIPTS:
        print(f"=== {name} ===")
        runpy.run_path(str(HERE / name), run_name="__main__")
    print("ALL_CHECKS_PASSED")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
