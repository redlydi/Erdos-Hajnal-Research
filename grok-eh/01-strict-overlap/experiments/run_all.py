#!/usr/bin/env python3
"""Run every strict-overlap verification script."""

import runpy
from pathlib import Path

HERE = Path(__file__).resolve().parent
SCRIPTS = [
    "verify_r40_algebra.py",
    "verify_rank_price_threshold.py",
    "verify_audit_examples.py",
    "verify_fingerprint_and_income.py",
    "verify_two_cofiber_quantifiers.py",
]


def main():
    for name in SCRIPTS:
        print(f"== {name} ==")
        runpy.run_path(str(HERE / name), run_name="__main__")
    print("ALL PASS")


if __name__ == "__main__":
    main()
