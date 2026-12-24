#!/usr/bin/env python3
"""Run the full computational lab in order."""
from __future__ import annotations

import runpy
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPTS = [
    "00_self_test.py",
    "01_original_optimizer.py",
    "02_astra_r40.py",
    "03_dot2_r67.py",
    "04_dot1_r82.py",
    "05_dot3_r150.py",
    "06_strengthenings.py",
]


def main() -> None:
    sys.path.insert(0, str(HERE.parent))
    for name in SCRIPTS:
        print("=" * 60, name, flush=True)
        runpy.run_path(str(HERE / name), run_name="__main__")
    print("ALL LAB SCRIPTS COMPLETED")


if __name__ == "__main__":
    main()
