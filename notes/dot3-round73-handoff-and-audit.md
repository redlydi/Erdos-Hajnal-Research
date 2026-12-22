# Round 73 handoff and audit

Status: PARTIAL, Narrow-role width OPEN.

- R72 required transferring local-price exit capacity with loss depending on the tiny exposed cell. R73 replaces the mechanism by a single old-price bottom-up merge and one physical pooled mincut.
- Exact generic inequality (73.1): for original-price capped leaf packet laws, 256 N >= [A+A_M-1]_+. R70 gives (73.3). Consequently there is an actual disjoint-bank opposite-sign exit of native mass >=1/(16384D), both priors <=16384D m, uniformly even at superpolynomially tiny individual cell sizes.
- Audit: supports nested; chosen groups genuinely compatible across the cell, untested internal group signs are handled by actual packet support. Receiver and source are distinct in every merge. At different levels each vertex's incidence may double only at its own cell. A global unary cut deletes the union of charged physical vertices once. Each residual oriented arc can be invoiced only at the source's cell level, and the labelwise mark telescope charges each earlier deletion at most once. The reconstructed root packet is feasible at the original W, not a reoptimized price.
- Finite checks in experiments/check-dot3-round73.js: 480 cases/1280 merges/99012 packet-pair repairs/22240 incidence caps, 84 nonvacuous lower bounds. No Lean or independent worker.
- Important limitation: the exit is pooled, can be a different sign and different receiver bank, not the original cofiber receipt. R71 model can meet the result and still have exponentially cold original matching. It is not a hard full-score optimizer. Do NOT infer the gate from this result.
- Neighboring HEADs unchanged; no cross-branch writes.
- Next: exploit fixed H and hard singleton/radius/full-score hypotheses to turn polynomial-density pooled exits into a same-designated-cut gain or an old-score violation. Without that, no width closure.
