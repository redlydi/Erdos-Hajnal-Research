#!/usr/bin/env python3
"""Run every Round 2 array-exclusion check."""

import pathlib
import runpy
import sys


def main():
    here = pathlib.Path(__file__).resolve().parent
    scripts = [
        "verify_ultracold_light_shores.py",
        "verify_shore_homogeneous_exclusion.py",
        "verify_c5_path_transfer.py",
        "verify_saturation_and_cores.py",
    ]
    for name in scripts:
        print("===", name, "===")
        runpy.run_path(str(here / name), run_name="__main__")
    print("ALL CHECKS PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
