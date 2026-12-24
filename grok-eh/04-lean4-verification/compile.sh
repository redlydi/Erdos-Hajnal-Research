#!/usr/bin/env bash
# Compile every Grok EH Lean module. Core modules need only Lean 4.
# MatchingEnergy and SimultaneousPaths need Mathlib v4.37.1 (`lake`).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
LEAN="${LEAN:-lean}"
fail=0

compile_core() {
  local src="$1"
  echo "== $src =="
  if ! "$LEAN" -DwarningAsError=true "$src"; then
    echo "FAIL $src"
    fail=1
  fi
}

mkdir -p GrokEH
"$LEAN" -DwarningAsError=true -o GrokEH/FiniteSets.olean GrokEH/FiniteSets.lean
LEAN_PATH="$ROOT${LEAN_PATH:+:$LEAN_PATH}" "$LEAN" -DwarningAsError=true GrokEH/StrictOverlap.lean
LEAN_PATH="$ROOT${LEAN_PATH:+:$LEAN_PATH}" "$LEAN" -DwarningAsError=true GrokEH/NarrowRoleWidth.lean
compile_core GrokEH/OriginalOptimizerDescent.lean
compile_core GrokEH/InducedC6Forcing.lean

if command -v lake >/dev/null 2>&1; then
  echo "== Mathlib modules =="
  lake env lean -DwarningAsError=true GrokEH/MatchingEnergy.lean
  lake env lean -DwarningAsError=true GrokEH/SimultaneousPaths.lean
else
  echo "lake not found; skipped Mathlib modules"
fi

if [[ "$fail" -ne 0 ]]; then
  exit 1
fi
echo "ALL_REQUESTED_MODULES_CHECKED"
