#!/usr/bin/env python3
"""Run every exact checker for the Round-2 tester-to-native manuscript."""
from __future__ import annotations

import runpy
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPTS = [
    "check_01_engine_separation.py",
    "check_02_convertible_native.py",
    "check_03_hall_transport.py",
    "check_04_quantifiers_tree_moment.py",
    "check_05_variational_tilt.py",
    "check_06_word_cell_barrier.py",
]


def main() -> int:
    sys.path.insert(0, str(HERE))
    for name in SCRIPTS:
        print("===", name, "===")
        runpy.run_path(str(HERE / name), run_name="__main__")
    print("ALL R2-02 CHECKS PASSED")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
