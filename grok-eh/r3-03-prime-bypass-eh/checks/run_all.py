#!/usr/bin/env python3
"""Run every R3-03 Fraction verification script."""
from __future__ import annotations

import runpy
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPTS = [
    "verify_weak_eh_and_quotients.py",
    "verify_growing_width_entropy.py",
    "verify_collapse_and_mismatch.py",
    "verify_structural_barriers.py",
]


def main() -> None:
    sys.path.insert(0, str(HERE))
    for name in SCRIPTS:
        print(f"=== {name} ===")
        runpy.run_path(str(HERE / name), run_name="__main__")
    print("ALL R3-03 SCRIPTS COMPLETED")


if __name__ == "__main__":
    main()
