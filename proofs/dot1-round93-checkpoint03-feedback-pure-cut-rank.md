# DOT-1 R93 CP03 — fixed-H pure-cut rank feedback excludes the entire small s log p regime

PROVEN in the stabilized hypothetical hard class of R23/R35. Bypass lane discovered binary pure-cut recursion; independent audit checked adaptive sampling and stronger optimum threshold. Root sharpens by exact original rank feedback. No claim for unrestricted s log p. Synchronized baseline Dot1 a239347, Dot2 2af38b2 (CP16 actual certified predecessor density), Dot3 189039e, Astra d4c0d12, Grok 02608ab.

## 1. Original exact inputs, no fixed-price transfer

Write P=ln p, lambda=s/xi, M<=exp(-(1-o(1))P/s), alpha(T),omega(T) the OLD original ranks, budgets one. From Astra R35 (3), for any actual nonempty support S of mass w:
  alpha(S)omega(S) >= e^-xi w^s (p y_S)^-xi.
For any actual W containing S, alpha(S)<=alpha(W), omega(S)<=1, so if L=ln(1/m(W)), r=-ln alpha(W), D=P+lambda L-r/xi,
  y_S >= exp[-1-D] (m(S)/m(W))^lambda.   (93.3.1)
This uses correct original rank factor and not just the weaker lower floor. D>=-1 since y_W<=1. All physical restrictions are true induced graphs.

Let fixed H be omitted on stabilized actual hereditary class C. Along any finite monotone edge-insertion chain on h=|H| labels from empty graph to H, empty present in the hypothetical non-EH stabilized class (otherwise fixed independence upper bound gives EH by the elementary Ramsey bound), take first absent type G0=F+ad after present F. More generally if empty omitted, use absence of independent h-set, already EH by Ramsey, so hard class impossible. Stabilization means C is non-EH, but C∩Forb(F) is EH for each present F on chosen finite horizon, as in R23. Thus choose actual certificate exponent delta_F>0 for F-free graphs in C. The monotone step matters: ad is BLUE in F, RED in absent F+ad. F is certified in the relative class, not asserted EH in all graphs. Degenerate h<=1 is trivial; hard h>=2.

## 2. Adaptive density lemma with measured alpha(W)

Choose kappa>1/delta_F and C>h*kappa, fixed. For D>=D0 (D0 sufficiently large fixed), sample N=ceil exp(kappa D) old iid m_W labels. Assume log(1/M)-L >= 3 log N+o(D) with surplus tending infinity; below we verify much stronger uniformly. On each actual residual S of mass>=m(W)/N^2, (93.3.1) gives y_S>=exp(-1-D-2lambda log N). The largest atom on S is <=M N^2/m(W), too small in our regime; hence BOTH actual sign closed rows have max conditional mass >=exp(-1-D-2lambda log N). Greedy record-and-delete container algorithm of R23/CP16: for a homogeneous target in sample, query a deterministic largest opposing-sign row pivot, delete pivot alone if absent from target, else record actual sample index and remove its closed opposing neighborhood. Stop at m(S)<m(W)/N^2. The record length k<=ceil(2 exp(1+D+2lambda log N) log N)+1. For fixed D0 large and lambda small, N^delta_F>2k+2 since kappa delta_F>1. Conditional on recorded sample indices and values, residual container determined; any k+1 further target labels have probability at most N^-2 each. Union over ordered records of length <=k and choices of additional k+1 indices bounds failure <=(k+1)/N for each sign. Collisions <=N^2 M/m(W). Thus with probability >=1/2 (choose D0 large), actual DISTINCT sample contains F by certificate; ordinary labeled injective F product density >=(1/2)N^-h. For D in [-1,D0] use constant N=ceil exp(kappa' (D0+1)) sufficiently large for all residual row bounds and same container estimate; density bounded below by fixed constant. Uniform quantitative condition on M as above. No EH certificate for arbitrary colored F claimed.

Freeze real h-2 labels Z of an actual F copy. Its true full external profile cofibers A_Z,D_Z for a,d satisfy that ALL distinct cross pairs are BLUE, since F+ad absent in C. The expectation of their product conditional old fractions is >=actual labeled density. So some actual frozen Z gives both fractions >=(1/2)N^-h. If cofibers coincide (equal words), entire real stock is stable and can split into disjoint children of at least one quarter of that width, as individual M/m(W) negligible. Otherwise actual cofibers disjoint. Therefore for D>=D0 (increase D0 to absorb fixed factors) genuine disjoint anticomplete children W1,W2⊂W each have old width >=m(W) exp(-C D). For D in [-1,D0], width >=m(W) exp(-C0) with fixed C0. Old u rank additivity alpha(W1)+alpha(W2)<=alpha(W) is EXACT on same physical owner; no reoptimization. Select child with alpha<=alpha(W)/2.

## 3. Exact feedback recurrence and contradiction

Assume along hard subsequence sP<=c<ln2/C. Beginning W=V gives L=r=0,D=P. Each selected true child with D>=D0 satisfies
  L'<=L+C D, r'>=r+ln2,
  D'<=D+C lambda D-ln2/xi <= D-(ln2-C c)/xi.
Thus D never increases in this regime. Number of steps until D<=D0 is <=1+P xi/(ln2-C c); if actual D falls below -1 already contradiction. Total logwidth L <= C P [1+P xi/(ln2-C c)]. Since sP bounded and xi->0, L/(P/s)<=O(s+xi sP)=o(1). All sample logarithms <=O(P) (plus fixed constants), so log(1/M)-L=(1-o(1))P/s overwhelmingly dominates, uniformly over actual adaptive steps: collision and diagonal assumptions above valid. Upon D<=D0, one more literal split costs L'<=L+C0 and r'>=r+ln2, hence D'<=D0+lambda C0-ln2/xi<-1 late, contrary to (93.3.1) on new support. Thus no such hard subsequence exists.

For any kappa>1/delta_F and C>h*kappa, liminf s log p >=ln2/C. Sending C down to h/delta_F:
  liminf s log p >= delta_F ln2 / h.
This is a fixed-H positive threshold for the **actual full original optimizer**, not merely strict-overlap in a measured bank. If the certificate uses c n^delta instead of n^delta, increase D0; constant irrelevant. It strictly strengthens the direct binary full-tree threshold delta_F ln2/(e h): that bound follows by all branches and ignores actual chosen-child rank in radius. No rate coupling xi^2 P assumed. The proof uses R35(3) with old alpha at every step, exact anticomplete real cofibers, and fixed-H stabilization.

## 4. Remaining limitation

This does not eliminate sP above the fixed threshold. In that case the positive width debit C lambda D can exceed ln2/xi even at start; conditional radius then weakens along binary recursion. Need macroscopic *many* paid homogeneous children, or globally more efficient rank payment with width cost less than fixed power of p. Standalone local directed replay CP01/02 does not give this. Not a complete EH proof or Strict Overlap closure.

Independent audit checked R23 sample replay including collisions, equal-word split, true pure wrong signs and old rank. Agent independently derived all-branch adaptive threshold; coordinator's one-child feedback uses exact stronger (3), not a new local optimizer.