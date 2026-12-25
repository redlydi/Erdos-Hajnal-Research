# R82 CP02 — quantitative prescribed one-flip ring on fixed physical banks

PARTIAL. R81 CP07/10/14 exact classification and near-saturation obstruction. Astra CP13 d4c0d12d4309d9b8499805876e1e39f4c3bd9d59. No R35 score input is assumed; hence no original contradiction claimed.

Let h>=3 disjoint physical role banks with exact probability b_i and actual forward (= requested sign) couplings gamma_i with these marginals. Suppose no forward transversal of the cyclic system. Put d_i=(b_i tensor b_(i+1))(forward sign); for distinct cut seams i,j, independent remaining path component sampling gives d_i+d_j<=1 (R81 CP06). Set Delta_ij=1-d_i-d_j and epsilon=max Delta_ij. Assume epsilon below the fixed h-dependent threshold in the proof. Then for EACH designated seam, independent sampling from all original b_i gives a literal ring with precisely that seam flipped and all other seams forward with probability >=c_h>0. All proper and full caps of this product law survive trimming. No arbitrary foreign chord asserted.

## Two-cut synchronization, then transitivity

Cut two seams, couple the two disjoint forward paths with their exact priors and sample independently. Both closing bits cannot be forward, and probability both backward equals Delta_ij. For three distinct i,j,k,
d_i=(1-Delta_ij-Delta_ik+Delta_jk)/2,
so |d_i-1/2|<=epsilon. Couple independent actual forward trajectories: one-step parallel shift disagreement of their cross-bits is <=2epsilon. To see it, with X first step x→x', Y first step y→y', and Y suffix y'→z along the cycle (initial y to z length h-2), two-cut complements compare the initial cross-bit at seam i to the bit from z back to x at seam i-1, and compare the latter to the shifted cross-bit at i+1; each complement fails with probability <=epsilon. This is the near-saturation coupling of R81 CP07, not a simultaneous coupling of all original banks.

Choose reference seam0, record r=(x0,x1) with law gamma0. For two independently sampled records define A(r,s)=1 iff r.source to s.target is forward; A(r,r)=1. Let nu be record prior. It has product forward density d0. For three iid forward trajectories r,s,t, use role0 from r, roles1..h-2 from single actual s trajectory (its interior edges automatically forward), and role h-1 from t. Seam0 is A(r,s). Parallel shifting the cross-bit of s,t along h-2 seams costs <=2(h-2)epsilon; comparing closing bit to 1-A(r,t) by two cuts costs <=epsilon. If A(r,s)=A(s,t)=1,A(r,t)=0 and no such discrepancy, a forbidden forward transversal results. Thus transitivity defect
tau=nu³{A(r,s)=A(s,t)=1,A(r,t)=0} <=(2h-3)epsilon.
Similarly take h independent actual trajectories, role i from trajectory i at step i. These roles have exactly product b_i. Total error comparing the first h-1 consecutive seam bits to A(r_i,r_(i+1)) is <=(h-2)(h-1)epsilon by parallel shifts, closing differs from 1-A(r0,r_(h-1)) with probability <=epsilon (cut0,last). Thus a record chain with all A(r_i,r_j)=1 for i<j gives exactly the desired one-flip ring except on error event of probability <=h² epsilon.

## Elementary positive chain mass

Take N=100h² iid records, distinguish sample indices even when actual records repeat. Probability any transitivity violation <=N³ tau. If the reflexive relation on indices is transitive, mutual equivalence classes can be linearly ordered internally to form a partial order (their quotient is a poset). If no ordered forward chain of h distinct indices, that poset has height <=h-1, each mutual class size <=h-1. Partition into h-1 chain-rank antichains; number of comparable forward pairs <=(1-1/(h-1))N²/2. Restoring reverse mutual edges adds <=(h-2)N/2, plus N loops. Hence normalized relation density <=1/2-1/[4(h-1)]. On other outcomes density<=1. Expected density=(N-1)d0/N+1/N>=1/2-epsilon. Therefore P(chain OR transitivity violation)>=1/(8h) for epsilon sufficiently small. If N³(2h-3)epsilon<=1/(16h), P(chain)>=1/(16h). Exchangeability and union over <=N^h ordered distinct indices imply iid h-chain mass >=1/(16h N^h).

Take epsilon<=min{1/(100 h^4 N³),1/(32h³ N^h)}; then product literal one-flip probability >=1/(32h N^h)=c_h. Rotation chooses any designated flipped seam. All physical vertices distinct by disjoint banks; repeated record indices in intermediate proof do not identify labels across banks.

## Limitation

No assertion when defects are not tiny. Near-saturation product error may be prohibitively expensive under ancient original native tariffs; product success gives the flipped word, NOT the demanded orientation. This is stronger than the exact CP07 parity classification for one-flip realizability, but does not close Cyclic Consistency under full R35.
