# R301 — independent external counterexample verification

**Outcome: general Erdős–Hajnal REFUTED (formal theorem, independently rechecked).** The mathematical result is external, not authored by this research branch. The preprint is *Counterexamples to the Erdős–Hajnal conjecture*, Tianyue Dai, Jie Ma, Yanmohan Wang and Ziyuan Zhao, dated 27 December 2026: https://hexagonmath.org/2612.09547v1 . The formal C6 result is in the accompanying code (not proved in the written preprint). Peer review and a DOI are not asserted.

## Immutable source and independent execution

Source: https://github.com/dct-cell/graph-theory-results/tree/65b6eaaa0b8390f812e088d0981eef338c08f052/erdos-hajnal/lean

* Git HEAD: `65b6eaaa0b8390f812e088d0981eef338c08f052`; clean tracked source after build.
* Lean toolchain: v4.35.0, commit `eb6cafb7290e8bd5f2937522d8d804f58f02bafc`. Downloaded official release archive SHA-256 `7289597a44543246c9227b8cae501767e095ce17f6d448b95fc4a8dc97268f6d`.
* All dependency HEADs matched the pinned manifest; mathlib `56a005855ea17e0b0958f73ec801ae140b0a1679`. Cache used where available; remaining modules compiled locally.
* Independently executed `lake --wfail build`, completing 2397 jobs; `lake env lean -DwarningAsError=true Audit.lean`, checking 1231 project theorems.
* Downloaded exact official Formal Conjectures problem 61 at `d3dbc6f0a6e87ee69238d653b045db30ca5a6c63`, SHA-256 `06322fcf11799a088c3205d27d3bf97e47f9b4169e8cb769c84b2f40de858d44`.
* Inspected the pinned project's `verify.py`, then independently executed `python3 verify.py --source <downloaded pinned 61.lean>`. The script proves the literal negation of the reference theorem using the unchanged reference definition and statement, exports 17 named theorem roots, audits unsafe declarations and axiom names, and replays the export in default Lean kernel under `LEAN_ABORT_ON_PANIC=1`.
* Exit code 0. Final actual output:
```
Build completed successfully (2397 jobs).
Checked 1231 theorems of the project.
Axioms used: [Quot.sound, Classical.choice, propext]
'Erdos61.negative' depends on axioms: [propext, Classical.choice, Quot.sound]
The negation matches Formal Conjectures at d3dbc6f0a6e87ee69238d653b045db30ca5a6c63
17 theorems exported. Axioms: Classical.choice, Quot.sound, propext
Lean default kernel accepts the solution
leanchecker accepted the export.
```
This is a distinct local execution, not reuse of Dot-1's logs. Dot-1's independent successful verification is also recorded at https://github.com/redlydi/Erdos-Hajnal-Research/blob/fcb2d26f8ff7e0ce95e2efa2e001b79e590ccb82/notes/dot1-round153-independent-lean-verification.md . No claim of upstream hosted CI having run.

## Actual statements

`ErdosHajnal.theorem_1_2`: for every sufficiently large n, a graph exists with maximum independent/clique size strictly below exp((log n)^(99/100)), avoiding every induced H admitting a rotation. In particular C7 admits a rotation (literal independent tokens 0,2,4 -> 0,2,5 -> 0,3,5 -> 1,3,5 -> 1,3,6 -> 1,4,6 -> 2,4,6 -> 2,4,0). For each c>0 this upper bound is below n^c once log n>c^(-100). The formal `ErdosHajnal.conjecture_1_1_false` directly negates the standard quantifier order, even allowing the lower bound only eventually.

`SixCycle.no_long_cycle`: for each epsilon>0 some K exists such that for every sufficiently large n there is G on n vertices with no induced cycles of length >=6, independent number <=K and clique number <n^epsilon. `SixCycle.conjecture_fails` is the exact negation for fixed H=C6. See https://github.com/dct-cell/graph-theory-results/blob/65b6eaaa0b8390f812e088d0981eef338c08f052/erdos-hajnal/lean/SixCycle.lean#L49-L76 . Both theorem roots were among the 17 exported and accepted.

## Six independent Astra 6.2 MAX lanes (source-level audit)

All six actual agents used the requested available model/reasoning setting. They did not individually perform independent kernel builds; the coordinating execution above did.

1. Statement lane: matched the exact official statement, fixed witness C7, universe lift only.
2. Rotation lane: checked literal C7 token sequence and the no-rotation embedding obstruction.
3. Growth lane: checked parameter m=2^(40 a^92), d=200a^8, n<=m^a; high-clique sampling bound exponent <=(2-a)h, h=m^12. Outer exponent arithmetic 93*.99>92 verified.
4. C6 lane: checked all 21 source modules (7778 lines), no proof placeholders or unsafe declarations in source; checked the three label rules, actual construction and exclusion of long induced holes. The kernel run additionally verifies the literal formal theorem.
5. Provenance lane: checked preprint date/source, authors and version; no DOI or peer review asserted. Literature assertion about almost all trees is not among the formalized theorem roots.
6. Barrier lane: analyzed implications for the actual R35 program and gave a positive C6-specific two-bank theorem and counterexamples below.

## What survives of the original research program

* [Exact forest AP gluing obstruction](../proofs/dot3-round301-exact-forest-ap-counterexample-on-true-owner.md), commit `33fa90b3e2731c2bcc8751bbee2f467938548ff1`: a genuine hard original owner obtained from a fixed forbidden non-EH graph admits exact unit marginal AP forests on actual banks, without a required global induced transversal. Unrestricted forest/pairwise-to-global extraction is refuted. This does NOT refute a gate with additional legal-master antecedent.
* [Induced window stationarity obstruction](../proofs/dot3-round301-long-hole-free-window-stationarity-obstruction.md), commit `52202711db221483380565fce134fe6a45503255`: exact stationary P5-window extraction fails on the genuine long-hole-free owner; acyclic finite window graph. Quantitative TV lower bound not necessarily polynomial in p.
* [C6 edge-sign Narrow-role Width](../proofs/dot3-round301-c6-edge-sign-narrow-role-width.md), commit `1f898810797376f44af3df41171e45bc4066950b`: proved the actual fixed-two-bank AP upgrade for the **edge sign** under the stated old rank floors, arbitrary atom ages, and supplied legal weak law; complement gives nonedge sign on complement-C6-free graph. For fixed r>d=2+1/delta5 the flow mass is at least min(1/4,K^(2r)/(64(C_r+1)D^2)), with C_r=6r/(r-d), and cap (m_x m_y)^(1-(B+2r)s). This uses the already established C5 EH theorem. It does not settle the opposite sign or arbitrary H.
* [General matching-norm obstruction](../proofs/dot3-round301-general-matching-norm-obstruction.md), commit `b3659177b002ee6f354e2e7f40b6ed0c3bdb4583`: for F=co-C7, joining two copies of a counterexample by a diagonal matching preserves F-freeness, showing the C6 matching norm cannot hold under mere H-freeness and unit old rank weights. The fixture is NOT claimed to be a full global positive R35 optimum.

Universal Narrow-role Width in its isolated full-optimizer two-bank formulation remains OPEN. The exact first missing implication is full original R35 optimization + fixed arbitrary H + actual weak same-bank specified-sign law -> polynomial full AP law on those identical banks, or strict original score gain. General affirmative EH is no longer a viable target; the conjunction of all steps claiming to prove it must contain a false implication. One may continue to study standalone two-bank theorems and their valid scopes, not seek a contradiction of a checked external counterexample.
