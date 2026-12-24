#!/usr/bin/env python3
"""Run every Round-3 global Hall elimination check. All arithmetic is exact."""
from __future__ import annotations

import runpy
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPTS = [
    "check_01_repaired_u1_u2_u3.py",
    "check_02_stationary_hall_constants.py",
    "check_03_homogeneous_mass_exclusion.py",
    "check_04_r152_outside_r35_window.py",
    "check_05_full_r35_comparison.py",
    "check_06_hall_width_radius.py",
    "check_07_common_receiver_rank_payments.py",
    "check_08_remaining_gap_witnesses.py",
]


def main() -> int:
    for name in SCRIPTS:
        print("=" * 72)
        print(f"RUNNING {name}")
        runpy.run_path(str(HERE / name), run_name="__main__")
    print("=" * 72)
    print("run_all: ALL CHECKS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
