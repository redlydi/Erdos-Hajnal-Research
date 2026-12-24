#!/usr/bin/env bash
# Compile every Round 2 Lean module with warnings as errors, then print axioms.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
cd "$ROOT"
export PATH="${HOME}/.elan/bin:${PATH}"

lake build GrokEH2
for src in GrokEH2/*.lean; do
  echo "== $src =="
  lake env lean -DwarningAsError=true "$src"
done
lake env lean -DwarningAsError=true GrokEH2/PrintAxioms.lean

# Forbidden tokens in the Round 2 sources.
if grep -R -n -E '(^|[^[:alnum:]_])(sorry|admit|native_decide)([^[:alnum:]_]|$)|(^|[^[:alnum:]_])axiom[[:space:]]|@\[extern' \
    GrokEH2 GrokEH2.lean; then
  echo "FORBIDDEN_TOKEN_FOUND"
  exit 1
fi
echo "ALL_ROUND2_MODULES_CHECKED"
