# Signed global certificates: physical wrong-neighbor overlap, with adaptive masks

**Exact necessary inequality; general Erdős–Hajnal remains OPEN.** This is an independent general-target line, not a transfer of local prism repair rates. It uses the [arbitrary-H exact physical quotient obstruction of Dot-2](https://github.com/redlydi/Erdos-Hajnal-Research/blob/a0280921838f31f258e168e748c65060e7486206/notes/dot2-general-quotient-exclusion-and-two-palette-closure.md) and a direct conditional sampling argument.

## Setup and tail for exact tables

Fix H of minimum bad order h>=3 and one actual H-free owner Z with z=p^omega(1), true positive maximum closed degree <=z/p, A=alpha(Z)=z^o(1), and both hereditary rank floors R_sigma(U)>=R_sigma(Z)(|U|/z)^t, t=o(1), t>0. Fix v∈H, F=H-v of size f=h-1 with a fixed EH exponent c_F>0 by this minimum-order induction. Let s=floor(p^gamma) disjoint actual banks B_i be offered, gamma>0 fixed. No wall between their signed interfaces is assumed.

In any literal pure physical table, the number m of cells of width beta_i with beta_i^t>=theta is at most O_H(theta^(-K)), provided theta>=4A/z and p theta^a is sufficiently large, where K=1+1/c_F and a=1+fK. Proof: nominal ranks in these m cells are <=1/theta by adding actual stable or clique witnesses. In each, a maximum real stable palette S_i has |S_i|>=A theta; augmentation outside its closed touch gives open touch mass >=theta-A/z>=theta/2. For uniform root x, its actual touched indices reach >=m theta/4 with probability Omega(theta). An index set of order ell=ceil(2 theta^(-1/c_F)) contains F or violates the known EH exponent of F at the nominal rank bound. When m exceeds a suitable constant times theta^-K, count F-copies by double counting all ell-subsets of the actual touch set. Mean number of touched literal F-copies is >=c_H m^f theta^(1+fK). But for each fixed F-copy, fix an actual pin in each role requiring v-nonadjacency and ask x to avoid their closed neighborhoods. On remaining roles choose any authentic touched neighbor of x inside that role's palette. Literal signs across all the nominated cells realize H, distinctness holds by the disjoint banks and actual edge/closed neighborhood tests, and therefore that F-copy's actual touch event must lie in the union of <=f fixed closed neighborhoods. Total mean at most f m^f/p, a contradiction at the stated threshold. This exact version does not assume the cells are fixed inverse powers of p.

## Actual signed sampling law

Let X be any law on true transversals, one label in every B_i. Set L=D_KL(X || product of true uniform bank laws)=sum_i log|B_i| - H(X). Let J(X) be its actual signed quotient (the desired bits may also be fixed in advance if X realizes them). A deterministic or randomized task may nominate a possibly adaptive mask M of uncertified pairs of indices of size <=s² p^-xi with fixed xi>0. All assertions below refer to both endpoints of actual wrong bits; no pair independence of X.

For each exact template j, define a Bernoulli prior on subsets R of the union of banks using independent inclusion rates r_v^j (chosen as functions of j ONLY). Given X=x,J=j and the chosen M, sample R from this prior conditioned on including all of x and avoiding the union of all actual neighbors of x in the error graph for template j, OMITTING wrong edges on index pairs in M. The bits of x agree with j even on masked pairs, so the two conditioning demands are disjoint. Conditional divergence to the prior is exactly
     
    sum_{v in x} log(1/r_v^j) + sum_{v in N_error,unmasked(x)} log(1/(1-r_v^j)).
     
The union is charged once. Integrating gives an upper bound on I(X;R|J) (for randomized M use the joint law of X and M, or conditional convexity). Let a_v^j=P(v in X | J=j) and b_v^j=P(v in this actual unmasked wrong-neighbor union | J=j). Optimizing rates gives r_v^j=a_v^j/(a_v^j+b_v^j), and the cost
     
    Phi_j = sum_v (a_v^j+b_v^j) h_2(a_v^j/(a_v^j+b_v^j)).
     
Terms with both probabilities zero vanish; endpoints with one probability zero use the constant Bernoulli rate by continuity. Equivalently Phi_j is within s of sum_v a_v^j log(1+b_v^j/a_v^j), since the extra term b log(1+a/b)<=a. Thus the relevant payment is overlap of actual occupancy with the physical wrong-neighbor union, not the raw wrong graph density or separate single-role marginals.

## Mask recovery without paying for the list of index pairs

For each revealed (j,R), define U_i⊂R∩B_i to consist of the ACTUAL rows having at least one j-wrong neighbor in R in at most d0=floor(s p^(-xi/2)) foreign banks. This definition never uses the hidden M. Let I⊂[s] be the roles of mask degree <=d0 in the realization. At most 2 s² p^-xi/(d0+1)=o(s) roles fail. For every i∈I the real X_i necessarily belongs to U_i: all its wrong neighbors in unmasked banks were excluded by construction. The actual row sets for different realizations of M need not be the same if one defines them by M; the present U_i are fixed after revealing (j,R), which is why we need only the short role-set I, not an entropy payment for the full adaptive mask.

For a sufficiently small fixed u>0, fewer than s/2 of these fixed U_i can have width >=s^(-u/t). Otherwise sample m=floor(p^eta) among those heavy cells with fixed eta<min(gamma,xi/2). Each actual row has at most d0 bad partner banks among the entire stock, so conditional on selecting its own cell the chance it must be removed due to some selected foreign bank is <=O(m d0/s)=o(1). There is one common selection with at least m/2 true cells retaining half width or more: use expected number of cells losing half, each measured against its own size. After removing actual rows seeing any j-wrong neighbor in any other selected R-bank, all cross signs are literal. The exact-cell tail with theta=2^-t s^-u forbids this, choosing u so gamma u K<eta and gamma u a<1. The hypotheses theta>=4A/z and p theta^a large hold on the normalized sequence. This reasoning also covers d0=0.

Reveal I using at most s log 2 nats. Then the conditional entropy of X given (j,R,I) is no larger than the sum of logs of its actual available cells: U_i for i∈I, B_i otherwise. At least s/2-o(s) coordinates have width <s^(-u/t), so
     
    (s/2-o(s)) u log(s)/t
      <= sum_i log(z/|B_i|) + L + H(J) + s log 2 + E_J Phi_J.
     
This is the promised signed inequality. For no mask one can use exact safe cells (rows with zero wrong neighbors in R), sharpen s/2 to s-s^a0 using the exact tail for some fixed a0<1, and omit s log 2. All quantities are finite with deterministic rates or their limits.

## Interpretation and obstruction

If all physical banks are p-wide, L=O(s log p), and the actual template description H(J)=O(s log p), the signed overlap entropy must still be Omega_H(s log p/t). For instance, for independent uniform labels from equal banks of total width bounded below, with sparse owner max degree z/p, the mean interbank bit is O(1/p), so H(J)<=O(s² log p/p) by subadditivity and binary entropy concavity. With 0<gamma<1 this is o(s log p), even though this is a genuinely mixed-bit transversal rather than a fixed stable event. A small description of the realized graph is not a cheap description of its stable correction cells.

Conversely, an upper bound of O(s log p) on the same-law occupancy cost E Phi would yield a rank contradiction, even if a small adaptive number of whole interfaces must be quarantined and global edge counts are high. Such a bound would follow, for example, if in the actual conditional laws b_v^j <=p^C a_v^j on occupied support (fixed C); it may hold much more generally because it is an average logarithmic charge. A single physical one-chord repair or many individually diffuse repairs neither imposes this ratio nor gives an adaptive mask of only polynomially rare foreign interfaces. The missing step is to force this SAME-frame upper bound using induced-H exclusion; do not infer it from low entropy of J, pointwise unconditional row caps, or marginal caps on differently conditioned cores. This is a general-H necessary inequality and concrete sufficient target, not a closed EH proof.

The adjacent experiment independently tests 10,262 valid conditioned subset outcomes (41,048 role checks) on deterministic four-bank examples, and the auditor checked additional six-bank cases. They are not Lean or an asymptotic verification.
