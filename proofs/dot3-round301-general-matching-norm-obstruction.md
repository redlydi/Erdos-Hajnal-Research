# R301 — the C6 matching norm is not available for arbitrary fixed H

Status: PROVEN as a structural obstruction, NOT a counterexample to the full R35 fixed-bank gate.

Use the external counterexample of Dai–Ma–Wang–Zhao, *Counterexamples to the Erdős–Hajnal conjecture* (27 Dec 2026), at https://hexagonmath.org/2612.09547v1. Its pinned Lean theorem at https://github.com/dct-cell/graph-theory-results/blob/65b6eaaa0b8390f812e088d0981eef338c08f052/erdos-hajnal/lean/ErdosHajnal.lean#L113-L122 gives arbitrarily large C7-free graphs with both homogeneous numbers subpolynomial. Complementing, choose a sequence Q_n on n vertices avoiding F = complement(C7), with max(alpha(Q_n),omega(Q_n)) = n^{o(1)}.

Take two disjoint literal copies X,Y of Q_n and join x_i to y_i for each i, with no other cross edges. Call the resulting graph G_n.

**Claim 1.** G_n is F-free. Indeed if an induced F meets both shores, its cross-edges would be a matching. Every vertex of F has degree four. In a nontrivial matching cut, each vertex has at most one neighbor across the cut, hence at least three within its own shore. Both shores must therefore contain at least four vertices, impossible for seven vertices. An F wholly in one copy is excluded by construction.

**Claim 2.** Both alpha(G_n) and omega(G_n) are at most 2 max(alpha(Q_n),omega(Q_n)) = n^{o(1)}. Intersect any homogeneous set with the two shores. In particular there is no universal polynomial bound on the number of literal induced cross-matching pairs in terms of the two shore homogeneous numbers for arbitrary fixed F. This is precisely where the C6-specific combinatorial input from the preceding proof is essential.

**Claim 3.** Even actual unit-normalized rank weights and a weak paid law alone do not repair the norm. Give each vertex mass m=1/(2n), stable weight u=1/alpha(G_n), clique weight v=1/omega(G_n). Both weighted full ranks equal one. Give the n legal (edge-sign) diagonal records probability 1/n. Its marginals are bounded by 2m. For a fixed exponent r>0 the diagonal sum
```
sum_i (u_{x_i} v_{x_i} u_{y_i} v_{y_i})^r
= n (alpha(G_n) omega(G_n))^(-2r)
= n^(1-o(1))
```
diverges. Thus the matching moment used in the C6 proof cannot be extended by unit rank normalization alone.

For s_n -> 0, fixed B, multiplier n^{o(1)}, the total mass of any law on this literal edge cut with full AP cap n^{o(1)} (m_x m_y)^{1-Bs_n} is at most n^{-1+o(1)}. In particular it cannot be bounded below by a fixed inverse power of any subpolynomial parameter p_n. This follows by summing the cap over precisely n edges; there are no other admissible records.

**Scope audit.** Uniform measure and unit old ranks here do not certify all hereditary positive-support floor and global R35 optimization comparisons, nor a positive least-support optimizer. This example cannot refute the exact full-optimizer two-bank gate. It instead rules out extending the C6 matching-norm argument to arbitrary fixed H using H-freeness and rank normalization only. In the actual R35 problem, a new full-optimization-specific inequality must be used. No new proof of EH is claimed; the general conjecture is externally refuted by the pinned result above.
