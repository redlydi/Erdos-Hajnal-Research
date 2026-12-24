# Lean 4 audit and formal verification

This folder is the Grok Build Lean 4 audit of the general Erdős–Hajnal research branches.

- [`AUDIT.md`](AUDIT.md) classifies every existing `formal/*.lean` file and records the remaining open implications.
- `GrokEH/` contains newly checked unconditional modules and API ports of the two Mathlib files.
- `compile.sh` rebuilds the core modules. The Mathlib ports need `lake` and Mathlib v4.37.1.

General Erdős–Hajnal, Strict Overlap, and the Narrow-Role Width broad-source hypothesis remain open. Nothing in this folder is a complete proof of those statements.
