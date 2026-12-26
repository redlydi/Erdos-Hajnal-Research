# Strict Overlap on the original planted banks

**PARTIAL.** The conclusion $\mathbb E_R J\ge p^{-O(1)}$ under all the hypotheses of [R35 §1 and the stabilized input of §4](astra-round35-strict-overlap-full-optimization.md) remains open. This branch starts at 5fc24a5. No change of objective, parameters, optimizer, or marker banks is used in the results on the actual owner.

## Result on that owner

With $t=s+\xi$, assume $\limsup t\xi\log p<\log 2$. If for fixed $D,E$ the original planting gives probability at least $p^{-E}$ to $u_a,u_b\ge p^{-D}$, then the numerical Strict Overlap conclusion holds. One can include a prescribed marker sign in the event and conclusion. This is a sufficient condition. Neither bound is a standing hypothesis of R35.

1. [CP01](astra2-cp01-three-receiver-visibility-and-dark-cut.md) tests the two marker bands jointly on the root and both marker receiving sets. It chooses the largest band separately per coordinate and keeps the union of all eligible cells. The covariance estimate permits coincident stocks. The success calculation keeps $m_x$, uses the actual same $q$, and pays the original pair law and both clipped donor sums.
2. [CP02](astra2-cp02-two-private-paths-and-numerical-clipping.md) gives a second, simultaneous coupling of two old-rank transports and the real root at one center. The pre-filter mass is at least $b_T+b_{W_A}+b_{W_B}-\alpha_u(T\cup W_A)-\alpha_u(T\cup W_B)$. Its guards and the common history cap require a joint test. Formula (7) isolates the marker and entry costs which must still be paid for numerical $J$, even after the history has been paid.
3. [CP03 §1](astra2-cp03-original-income-and-exact-history-audit.md) proves the stated sufficient condition. Under the parameter bound alone, numerical failure forces a positive-mass transport on actual triples $a,y,x$ (or the other side) at simultaneously low original stable prices. For each fixed $d\ge50$ the mass with any of the three prices at least $p^{-d/3}$ is at most $2p^{-2d/3+10}/m(W)$ on the corresponding cut. The rectangle and witness sets may depend on $d$. This is neither a lower bound on the minimum atom nor a single choice working at every precision.

## Exact open implication

Here is a sufficient target for a contradiction, stated with the quantifier over choices left explicit. Suppose along a sequence of full R35 owners the expectation is smaller than every fixed inverse power. For **each fixed** $d\ge50$, every admissible CP01 preparation gives one of the following cuts on its selected stocks, after the common random-list test. The cut is existential within a preparation, not a statement about every list outcome.

* A visible donor stock $W$ and $T\subset H_Q$ satisfy $n(x,W)<p^{-d}$ throughout $T$ with the CP01 width bounds. The stable rank inequality (2) and the true conditional score comparison (11) in CP03 are necessary. Outside the parameter window their right sides have not been contradicted.
* A marker role $i$ has a hot donor stock $W$ and a disjoint root-hot, marker-cold stock $T$. On both stocks $d_i<p^{-3d}$, and for every $x\in T$
$$
 \sum_a \tau_i(a)\min\{1,n(x,W\cap N(a))\}<p^{-d}.
$$
  In particular $m(N(x)\cap W)<p^{-d+10}$. A large native flow can still be concentrated on these few ordinary contacts. Under the income bound CP03 forces the low-price path described above. At lower income the guaranteed flow can vanish.

It remains to show that under this failure assumption the full R35 comparisons preclude **both** outcomes for some fixed precision and preparation, or to obtain numerical mass on another actual set of histories despite the cuts. The absence of ordinary visibility alone does not furnish either implication. Excluding only the second alternative leaves the first in the unbounded parameter range.

## Checks and boundaries

[CP03 §2](astra2-cp03-original-income-and-exact-history-audit.md) constructs a family with both matched fixed-prior laws, exact $(a,b,q)$ projection and all required physical bits, but $J(a,b)\le 2m(X)/N^2$ for every planted pair. This disproves the inference from those data and atom-power face bounds alone. On $A$ the hereditary rank floor (R35 (3)) fails. Hence the family does not refute the requested theorem.

Run `python scripts/astra2_strict_overlap_audit.py` with NumPy and SciPy. The [finite checks](../scripts/astra2_strict_overlap_audit.py) tested 8,000 rational arm calculations, 200 primal and dual problems with maximum discrepancy below $7\cdot10^{-16}$ in this run, and all 336 ordered marker classes in three small versions of the diagnostic. They do not test the asymptotic implication or constitute a formal verification.

The original input included CP39–42, Dot-1 R114–116, Dot-2 R99 and Dot-3 R237–240. Later checks included [Dot-1 R117 CP03](https://github.com/redlydi/Erdos-Hajnal-Research/blob/f5ad7f28c485c1acdcd8bdc2cc27a79cea5b361e/proofs/dot1-round117-checkpoint03-impurity-flow-and-mixed-root-scalar-rank-entropy.md), used in the capped comparison in CP03, and [R117 CP04](https://github.com/redlydi/Erdos-Hajnal-Research/blob/84dd098c2c9ce2fd6f1771b7c288d90165b177fb/proofs/dot1-round117-checkpoint04-oldest-block-relative-preparation.md), which uses [Dot-3 R241](https://github.com/redlydi/Erdos-Hajnal-Research/blob/8e71761d98bb4603526bc93d43f03a7743644ee5/proofs/dot3-round241-atom-relative-correlated-signed-extraction.md). That preparation works on supplied histories. It does not give a polynomial upper bound on the losses in (7). The [Dot-2 R100 CP01](https://github.com/redlydi/Erdos-Hajnal-Research/blob/e152bb44dc8f8e4d657ea5ec29b93d4d4e5137bb/proofs/dot2-round100-checkpoint01-age-sorted-native-and-rank-dominance.md) variation requires an opposite-rank bound on the entire indicated residual. Neither of the cuts above implies that bound by the estimates proved here.
