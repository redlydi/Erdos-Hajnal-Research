# Round 30 — entropy contraction for genuine marked positive transport

PROVEN finite entropy transport bound, and an extension to actual marked guard-coordinate exclusions. This is complementary to the pointwise capped Hall flow. It contracts relative entropy of a REAL source prior under a chosen true positive kernel; it is not a universal Markov semigroup and does not permit replacing a path by an edge.

## 1. General expansion-to-entropy lemma

Let finite actual source labels (possibly physically marked types) have probability prior r, target law q (including a distinguished dummy failed state allowed from every source), and R be the genuine allowed edge relation. Assume for ALL real source subsets S
    q(N_R(S)) >= kappa r(S)^theta,     0<theta<=1, 0<kappa<=1.        (EC1)
For any actual source prior nu with finite KL(nu||r), there is an actual coupling on R preserving its source prior exactly, with receiving marginal lambda satisfying
    KL(lambda||q) <= theta KL(nu||r) + log(1/kappa).                    (EC2)

Proof. Finite convex duality (entropy variational formula and minimax on the finite product of per-source destination simplexes) gives minimum receiving KL equal to
    sup_f [ E_nu min_{z∈R(x)} f(z) - log E_q exp(f)].
A direct proof of the required bound: put h=exp(f)>0, g(x)=min_{z∈R(x)}h(z). For each real threshold a, all neighbors of {g>=a} lie in {h>=a}; (EC1) gives r(g>=a)<= [q(h>=a)/kappa]^(1/theta). Let b(a)=q(h>=a), B(a)=integral_0^a b(t)dt. Since b is decreasing, a b(a)<=B(a). By integration,
    E_r g^(1/theta)
      <= kappa^(-1/theta) integral_0^infty (1/theta) a^(1/theta-1) b(a)^(1/theta) da
      <= kappa^(-1/theta) integral_0^infty (1/theta) b(a) B(a)^(1/theta-1) da
      = kappa^(-1/theta) (E_q h)^(1/theta).
Entropy variational inequality with theta log(g^(1/theta)) proves
    E_nu log g <= theta KL(nu||r) + log(1/kappa) + log E_q h.
This bounds the dual supremum, proving EC2. No fixed common optimizer kernel for ALL priors is claimed. If q(dummy)=q0<1, binary KL gives actual failure at most [theta KL(nu||r)+log(1/kappa)+log2]/log(1/q0). On many conditioned real source states apply the finite result separately to each posterior and average; this is legitimate conditional transport, but the chosen kernels may depend on the states.

For the original EH owner, with source old measure on an actual stock and target L disjoint and nearfull, allow dummy old mass Delta=1-mu(L). Matched exchange gives mu(N[S])>=alpha(S)>=e^-xi mu(S)^t for t=s+xi (use actual closed neighbors and pay own labels in the excluded domain, or allow equality and mark). Thus EC1 holds on original source base (normalize by its domain and include its width in kappa), theta=t. This contracts conditional entropy from a flat-width source with KL O(log p) to O(t log p+xi+admission). Two real hops contract twice, but remain two hops.

## 2. Marked-guard coordinate filter: expansion for all masses and an entropy version

Use a genuine code stock C whose coordinate fibers have old mass <=1/p, r0 fixed coordinates. Sources are actual marked types (y,z), with reference probability r whose physical y marginal is <=H_mu mu (H_mu can be a fixed polynomial). GOOD edges are true positive contacts to actual destination L subset C, excluding edges whose receiver carries any of <=L0 specified real coordinate symbols of the source type, plus residual bad positive neighbors of total old mass <=epsilon u_y, epsilon<1/4 fixed. Add every source's own r0 symbols and pad to h=r0+L0 fixed symbols (private dummies allowed). Excluded old mass Delta=1-mu(L) may include C^c; assume it is fixed inverse-power small IF a small final dummy mass is needed. The expansion proof works generally with that actual Delta paid by dummy.

Let t=s+xi, choose fixed gamma>0 with gamma(h+1)<1/3 and t h<1. Set k_max=floor(p^gamma), theta=t/(1-h t)>0. Consider any source type set S of reference mass m. Its actual projection has old mass >=m/H_mu, and select one actual admissible type per physical label in that projection. Let m0=m/H_mu. Independently color genuine (coordinate,value) symbols into k colors, 2<=k<=k_max. Each physical coordinate-color bucket has expected old mass <=1/k; variance <=y/k. (Symbols in a coordinate are independently colored; sum squares fiber masses <=y.) With probability 1-O(r0 y k²) ALL true buckets have old width <=2/k. A given source's complete padded symbol set is monochromatic in some color with probability k^(1-h). By the choice of k_max, bad-coloring probability is o(k^(1-h)). Averaging weighted retained physical mass, some good coloring has a single bin with actual source mass at least m0/(2k^h). For a real stable witness in that bin the union of ALL its listed forbidden receiver buckets lies in the same r0 color-t physical buckets, total old width <=2r0/k. The residual forbidden neighbors cost at most epsilon times its actual old stable weight. Trim inside bin to a true mass w between m0/(8k^h) and m0/(4k^h), if this scale exceeds the maximum atom (checked below). Old matched exchange gives
    mu(GOOD neighbor union)+Delta
      >= (1-epsilon)e^-xi w^t - 2r0/k - w.                           (EC3)
All choices are for the fixed source subset S; this is precisely what Hall/entropy expansion needs. No claim one coloring works for every subset simultaneously. Any forbidden listed target shared by many source types is still paid by the same real color bucket of that history.

Take k approximately L_const m0^-theta for a sufficiently large FIXED L_const depending on h,r0,epsilon. Then w^t is bounded below by a constant times m0^theta, r0/k small enough relative to w^t, and w negligible compared with w^t by increasing L_const. For k<=k_max, whole-atom trim is valid since m0>=p^(-gamma/theta+o(1/t)) and w>=p^(-gamma/t+o(1/t)) while M<=p^(-(1-o(1))/s), gamma<1/3, t>=s. Hence GOOD union plus Delta >=c_h (m/H_mu)^theta. If required k exceeds k_max, then this lower bound is only O_h(p^-gamma). Put additional probability delta_*=C_h p^-gamma into the failed dummy by thinning real destination prior (take q(x)=(1-delta_*)mu_x on L, q(dummy)=1-(1-delta_*)mu(L)); then q of allowed union plus dummy is >=kappa m^theta for EVERY m, with kappa=c'_h H_mu^-theta (decrease the fixed c'_h). This also covers zero or atom-tiny source subsets without false rounding.

EC2 now supplies a true marked positive coupling with receiving KL to original thinned target plus dummy at most
    theta KL(nu||r) +theta log H_mu + O_h(1),   theta=t/(1-h t).
If Delta is p^-fixed and nu is polynomial dominated relative to the reference, dummy failure=o(1) (explicitly O(theta [KL+log H_mu]/log p+1/log p)). This removes the need to pay a separate fixed-posterior L∞ domination on each step. Unlike the capped flow, entropy alone does not give a pointwise endpoint bound; for Astra projection capacity use the explicit capped Hall theorem where applicable.

## 3. Interpretation of multiple private-return transports

For a fixed retained actual guard b, an ordinary polynomial posterior of a can be transported a→Y' into the actual private wing and then Y'→X into D\N[b] using nearfull matched expansion. The two chosen entropy kernels successively multiply the relative entropy cost by t (or theta with the actual represented coordinate exclusions), plus stated additive terms. Thus the receiving law after two true hops can have KL O(t² log p+1) for flat conditional source priors; caps from the earlier narrow-source Hall can be composed to get p^{O(t²)} old receiving cap in the appropriate exact flat regimes. This is a true positive two-hop path, not a direct edge. It gives no universal common x for differently conditioned private and common wings: separate diffuse measures can still have disjoint support, and conditioning on both actual guards can cost more than conditioning on one.

The positive joint-apex problem could be solved if one proved EC1 for the relation from actual weighted tuples of THREE wing witnesses to their COMMON positive neighbors in the allowed apex set, with suitable exponent and genuine projection control. EC1 for each separate coordinate does not imply it for the tuple. A private-wing MISS exclusion is not generally a bounded list of real code symbols. This precisely records why entropy contraction/near-stationarity does not by itself close the final mixed-sign gap.

PROVEN lemmas, PARTIAL global status. No universal closure claimed.
