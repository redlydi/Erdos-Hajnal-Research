# Round 57 scheduled handoff

Status: PARTIAL / OPEN. No independent external worker or Lean run this scheduled pass.

Synchronized HEADs:
{
  "dot1": "9b2a2b9e447eb2b5bfbe2265a74dce81896783a2",
  "dot2": "855c5439370f2f69201083630a0c271a80a24dec",
  "dot3": "6909e0c0fbadefbb14e1fc1434247102587b0717",
  "astra": "f60df377099b1212a245144d5326ab3b80939ce7"
}

Read Dot-2 R46 retagging/masks/foreign trees, common master and KKT exit, Poisson retagging and uniform soft fold; Dot-1 R67 handoff. R46.E had already improved R56 for two roles. R46.M paid all projections with a maximum congestion bound but did not yet use effective *excess* congestion for all arities.

New result: [R57 all-projection weighted excess](../proofs/dot3-round57-effective-all-projection-congestion.md). For an existing literal full record law P, \(|F|\ge\Lambda^2/(\Lambda+\sum_S\mathcal D_S)\) with old per-history full and proper projection caps. Each D_S is computed from that specific projection alone, rather than a maximum unweighted congestion over all roles. In rare fully aligned histories of unbounded count the old unweighted congestion can be arbitrarily large while every D_S is zero and full mass survives. Entropy slack gives (57.6); the inverse test localizes any cold simultaneous gate to negligible posterior overlap or large effective excess.

Audit:
- The explicit minimum of per-projection ratios is the same literal F law on one P and fixed history i. For every S its bound depends solely on x_S before marginalizing. All caps use original marks; history marginal bounded by lambda by any singleton. No probability product asserted for actual P; the product appears only in the specified resource ceiling.
- On b_i>0 precisely f_i=b_i^2/(b_i+max_S E_iS); zero b omitted. Cauchy-Schwarz twice gives (57.3). The projection relaxation uses monotonicity of [a b^2−b]_+ on nonnegative b, and does not erase the full projection term.
- The Shannon bound uses fair role mixture, its minimum posterior probability, and concavity. Actual unary upper bounds allow averaging prior information; they do not imply small information.
- Rare alignment example: disjoint copies of a fixed motif, deterministic role priors, number of histories arbitrary. All projection caps really paid; previous crude scalar C grows as N^(k−1). This is not a full-optimizer model. R53's proper-face-only obstruction is not refuted by this note.
- [Finite checks](../experiments/check-dot3-round57.js): 1200 random physical record/price tables; 43553 full records, 126039 different projection entries, 535543 cap checks, 43553 entropy checks and 175 rare-alignment calculations passed. Tests are finite sanity checks, not a proof of the optimizer extraction.

First open gate still the same prescribed-bank native receipt from the original fixed-H optimizer. Cannot infer a full P from separate faces or a true chain of edges. Even if P exists, must force a visible overlap AND finite effective full congestion or find a genuine strict original comparison. The new estimate lets the next attack examine effective full excess instead of superpolynomial ordinary congestion alone. No claim NRW closed.
