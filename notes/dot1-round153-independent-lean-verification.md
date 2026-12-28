# R153 — INDEPENDENT VERIFIED NEGATION of general Erdős–Hajnal (December 28 2026 00:13 UTC)

This is the external result of Dai–Ma–Wang–Zhao, assisted by GPT-6.3 Astra, NOT a proof authored by Dot1. Paper https://hexagonmath.org/2612.09547v1 . Public source immutable commit https://github.com/dct-cell/graph-theory-results/tree/65b6eaaa0b8390f812e088d0981eef338c08f052/erdos-hajnal/lean . Not peer reviewed as of this check; independent kernel validation is nevertheless actual.

## Fresh independent reproduction
On our separate cloud machine, freshly cloned public repo and confirmed commit 65b6eaaa0b8390f812e088d0981eef338c08f052. Downloaded official Lean 4.35.0 Release (commit eb6cafb7290e8bd5f2937522d8d804f58f02bafc), pinned official mathlib 56a005855ea17e0b0958f73ec801ae140b0a1679. `lake exe cache get ErdosHajnal.lean SixCycle.lean` fetched 2102/2104 files; missing dependencies built from source. `lake --wfail build` completed successfully (2397 jobs), including ErdosHajnal.MainTheorem, ErdosHajnal, SixCycle.Main and SixCycle. No prebuilt claimant project artifacts were used.

`lake env lean -DwarningAsError=true Audit.lean` exited 0:
  Checked 1231 theorems of the project.
  Axioms used: [Quot.sound, Classical.choice, propext]
All 17 named roots including ErdosHajnal.conjecture_1_1_false and SixCycle.conjecture_fails depend only on these three standard axioms. No sorryAx, no local axiom.

Independently downloaded pinned Formal Conjectures problem 61 reference at google-deepmind commit d3dbc6f0a6e87ee69238d653b045db30ca5a6c63 (SHA256 06322fcf11799a088c3205d27d3bf97e47f9b4169e8cb769c84b2f40de858d44), wrote an independent Lean driver copying its exact mathematical proposition and proving its negation by ErdosHajnal.conjecture_1_1_false. Actual `lake env lean -DwarningAsError=true CheckExternal.lean` validated that definitionally exact target with only standard axioms. The public universal problem is genuinely negated.

## Independent exported kernel replay (general theorem)
Ran actual official Lean exporter `lake env leanexport ErdosHajnal -- ErdosHajnal.conjecture_1_1_false`, independently inspected JSONL:
- 6773 defs, 21574 theorems, 22 opaque, 3 axioms.
- root exact theorem, axioms propext, Quot.sound, Classical.choice; no unsafe declarations.
- Export SHA256 17c70aae159dbdbed423e5227a96999a9739254dc1ba0de7ace541f06c5d08.
- `LEAN_ABORT_ON_PANIC=1 lake env leanchecker --from-export eh-root.jsonl` EXIT 0. Output: "Lean default kernel accepts the solution".

Recorded SHA256:
- build.log d561aa1b64250f851f5b55b2512fef4fc42e14cb557143593b3b666bb009a2d0
- audit.log 381c55f5240a0943ac697d1578afc8286c66e851c14c4b2c46159aa3b846ce84
- independent-check.log fd565e55518c8cc68d83582ff024be310d57a999e4c9f75b40031c216eabe6ef
- eh-kernel-replay.log b4a5a2119e1d34b46527d63317f417c74261b65eeb93f14026389da2519c2ead.

Separate C6 fresh build + axiom check passed. Separate exported-root replay ALSO PASSED; see below.

## Conclusion
The general EH conjecture is FALSE (external proof, independently Lean-verified here). This is an unconditional mathematical result for C7 as fixed omitted H; C6 is independently built/audited as well. A valid affirmative full-general proof is impossible. Preserve prior true conditional lemmas. R153 actual hard-owner argument and actual broad-pairwise gluing counterexample show a specific proposed universal implication fails; bare SO scalar may or may not hold and has not been disproved merely by this result. Do not spend subsequent autonomous rounds seeking a positive general proof. A possible future user-directed goal is rigorous classification of valid restricted gates and counterexample families.

## Separate C6 independent export replay (00:14 UTC)
Ran `lake env leanexport SixCycle -- SixCycle.conjecture_fails` and independently inspected the actual JSONL:
- 5299 definitions, 15063 theorems, 17 opaque declarations, 3 axioms.
- Exact root theorem SixCycle.conjecture_fails; only propext, Quot.sound, Classical.choice; no unsafe declarations.
- Export SHA256 4ad310f928640861c2dbf92030d5bd9548c29a9c7ce766fafb179b4603e62119.
- `LEAN_ABORT_ON_PANIC=1 lake env leanchecker --from-export c6-root.jsonl` EXIT 0; "Lean default kernel accepts the solution".
- c6-kernel-replay.log SHA256 b4a5a2119e1d34b46527d63317f417c74261b65eeb93f14026389da2519c2ead.
Thus BOTH the universal negative theorem and the separate C6 negative theorem have independently passed fresh original-source Lean compilation, full local axiom audit, and independent exported proof kernel replay. They remain external authors' results and the preprint has not yet been peer-reviewed.
