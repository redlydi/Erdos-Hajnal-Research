# Round 56 scheduled handoff

Status: PARTIAL / OPEN. No independent external worker or Lean run in this scheduled pass.

Synced at start:
{
  "dot1": "8cdfb2f12dce7935af44486b1627f14f28e28d96",
  "dot2": "6361b07dbb668d2ee69793011eff02ae99d55a3f",
  "dot3": "b2a3619dd5cccaf2b439820000562732da25297f",
  "astra": "f60df377099b1212a245144d5326ab3b80939ce7"
}

Read Dot-2 R45 exponential atlas tax, pooled history flow and price-scale native selectors; Dot-1 R67 mixed-template atlas and adaptive witness-information proof; Astra R38 handoff. R45 improves R55's cubic budget modulus and constructs literal pooled returns on the actual owner. It does NOT place them on prescribed diagonal histories.

New result: [R56 posterior-overlap retagging](../proofs/dot3-round56-posterior-overlap-retagging.md). Given pooled receipt P with old mixed unaries S,T, the actual history posteriors r,q, overlap d and physical congestion c, a true same-history sublaw has mass >= sum P d^2/(c+d) >= Lambda^2/(Energy+Lambda), where Lambda=sum P d, Energy=sum P c. This is obtained by explicit pointwise allocation; each original history gets its own actual allowed banks, conditional native arc and two unary caps. It incurs no factor equal to the number of histories. A polynomial information slack in (56.7) and polynomial energy also suffice. Small diagonal flow forces actual posterior anti-alignment or high congestion (56.4).

Audit:
- Retagging does not assert preservation of the intermediate third splitter label. It constructs a NEW sublaw dominated by the original history distribution and original physical edge law. It preserves all earlier pins via membership in true required banks, and only the stated two-new-role caps.
- Pointwise cap multiplication, two Cauchy-Schwarz applications, and binary entropy bound checked. Zero receipt support omitted. No independent choices of physical endpoints or of histories are used.
- R45.P1 normalized pooling uses its **joint** row and column budgets. Native congestion is the actual sum in (56.6), not a bound merely by Phi<=1. If extracting mass relative to unnormalized ownership alpha rather than lambda, multiply the new law by beta=sum alpha, and check beta explicitly. R45's native cap is not the final atom-power cap without separately proved conversion.
- Finite countermodel: four physical labels a1,z1,a2,z2, only positive edges a1-z2 and a2-z1. Histories i ask for a_i,z_i, each with point priors; pooled flow of mass 1 is off-diagonal. R56 has d=0 everywhere, correctly returns zero. This is triangle-free, not a hard full old optimizer.
- [Finite tests](../experiments/check-dot3-round56.js): 3000 seeded physical prior/receipt tables, 37740 real positive cells, including 5030 zero-overlap cells, and 90458 conditional unary checks; pointwise, energy and information inequalities pass. These are combinatorial sanity checks only, not a fixed-H or asymptotic proof.

First open gate: show from fixed H and the exact full original comparisons that the specific reached cofibers force polynomial native overlap at controlled receipt congestion (or another true same-cut receipt, or strict original comparison). R45.R55 and R67 give alternative old budget tests. No hypothesis in R56 can currently force the needed overlap unconditionally. Narrow-role width remains OPEN.
