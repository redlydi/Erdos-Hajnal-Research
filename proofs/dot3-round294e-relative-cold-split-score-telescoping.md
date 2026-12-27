# R294e — Relative cold-split deficit, and exact weighted entropy payment on a real refinement tree

**PROVED, PARTIAL.** Strengthens the local nearcriticality target in a complementary direction: the cold split loses nearly a whole entropy bit RELATIVE to its two actual children, even if the absolute two-bank score is already very negative. This is the two-bank specialization of the physical tagged-packet invoice idea in Dot2 R53 (overlapping priors); below is a direct proof with explicit full-AP-to-old-native caps and original score/radius telescoping. It does NOT prove that arbitrary H-free positive owners admit the required cold refinement tree.

## 1. Relative rank cost from the original cold native cut

Take any actual disjoint X,Y, actual conditional priors sigma,tau with old AP caps, and theta in (0,1). d=theta sigma+(1-theta)tau on U=X∪Y. Fix requested conflict sign (red for consumed stable price w=u, blue for consumed clique w=v). At fixed priors write f_X,f_Y,f_U for the maximum E ln price objective of just this rank. Pick actual U-optimal price w_U, and use feasible reference price w'=(1-delta)w_U+delta w, delta∈(0,1/2]. Then w'>=delta old w.

Let epsilon0 be the *actual* maxflow on this specified required-sign cut with source/target marginals sigma,tau and arc cap sigma_x tau_y/max(w_x,w_y) (OLD price). If general full AP packing is superpoly cold with given marginals, this epsilon0 is superpoly small, since original price floor gives cap poly(p)(m_x m_y)^(1-(B+1)s). New-price native capacity relative w' is <=delta^-1 times old arc capacity. Thus its true mincut has total marked source and target unary cost + remaining cross-conflict cap area <=epsilon0/delta. No graph changes.

For each actual bank, draw its own actual local optimal saturated compatible packet, independently across banks. Clip label x additionally with probability min(1,L p_X(x)/w'_x), with p_X its local optimal price, L>=1. Let R_X be expected retained w'-rank and G_X=f_X-E_sigma ln w'. As original w' feasible and local saturated law has inclusion sigma_x/p_X(x), E_sigma[w'_x/p_X(x)]<=1. Jensen and ln_+(z/L)<=z/(e L) imply
    ln R_X >= -G_X-1/(e L),
and similarly Y. Marked local labels can be discarded for expected price cost <=L times their unary cost. Each residual cross conflict can be repaired by deleting its cheaper w'-endpoint, expected cost <=L² sigma_x tau_y/max(w'_x,w'_y), since real bank packet draws independent and clipped inclusion <=L sigma_x/w'_x. The union is physically disjoint across the two banks; repeated charges only upper bound the true cost. Its surviving actual compatible rank <=1, hence
    R_X+R_Y<=1+L² epsilon0/delta.
Weighted log-sum on R_X/theta and R_Y/(1-theta):
    theta G_X+(1-theta)G_Y >= h(theta)-1/(e L)-ln(1+L² epsilon0/delta).
Because E_d ln w'>= f_U+ln(1-delta), rearrange to the exact relative cost
    theta f_X+(1-theta) f_Y-f_U >= h(theta)-E0,
    E0=-ln(1-delta)+1/(e L)+ln(1+L² epsilon0/delta).     (294.10)
For epsilon0 small take delta=epsilon0^1/4 (<=1/2), L=epsilon0^-1/4. E0<=4 epsilon0^1/4. If epsilon0=0 use limit; no division by a cold arc mass. This is one-rank cost relative to actual local fixed-prior optima; does not add multiple unrelated old-price gains.

## 2. Original local full-score inequality, including exact radius

Let F_U(d),F_X(sigma),F_Y(tau) denote full R35 fixed-prior optimized scores on actual original induced subgraphs, as in R294. The OTHER rank's optimum on U is no greater than weighted separate local optima by restriction. Entropy decomposes exactly H(d)=theta H(sigma)+(1-theta)H(tau)+h(theta). Actual local radii satisfy y_X<=y_U/theta, y_Y<=y_U/(1-theta) by restricting the realized orientation attaining y_U. Thus from (294.10),

    **F_U(d) <= theta F_X(sigma)+(1-theta)F_Y(tau)
                         -(1-s-xi) h(theta)+E0.**       (294.11)

This is the additive/relative form of a sharp local cold-cut deficit; unlike the absolute nearcritical theorem it continues to say something when both child scores are already very negative. For a noncold arbitrary physical split, the same computation using only restriction of both ranks gives the weaker
    F_U(d) <= theta F_X+(1-theta)F_Y+(s+xi) h(theta).
No removal of cross edges from original graph is represented as an induced restriction. A smaller few-vertex target graph H having a certain sign split is not used as a premise.

## 3. Weighted real refinement tree

Take any finite tree obtained by partitioning an ACTUAL support of d into two ACTUAL sub-supports at each internal node, conditional priors inherited from d and true bank masses. Let lambda_j=d(U_j), theta_j left conditional mass, and root mass 1. Label a node cold only if for one requested sign its actual old native epsilon_j verified above is small; use corresponding E_j from (294.10). At other nodes use only generic restriction. Sum the signed inequalities weighted by actual lambda_j. Parent/child scores cancel exactly once, and sum lambda_j h(theta_j)=H(leaf weights). Thus

    **F_root(d) <= sum_{leaves}lambda_l F_l(d_l)
            + (s+xi) H(leaf weights)
            - sum_{cold nodes}lambda_j h(theta_j)
            + sum_{cold nodes}lambda_j E_j.**           (294.12)

If root is original full m, its score eta>0 and every proper leaf score<=0; therefore weighted cold branch entropy must be <(s+xi) total leaf entropy + measured weighted errors. Even a single full root cut with cold appropriate caps contradicts positive score, consistent with R282. For an arbitrary narrow U, use its actual lower original old trial from Euler as the root budget; cannot claim eta as its conditional score. In particular any true cold-cut tree filling a narrow carrier must pay almost its full branching entropy in OLD local rank-score deficit, not only a fixed ln2 once. This can in principle overwhelm age cost if a sufficiently deep physical recursion of actual cold tests is forced.

## 4. Gap

Absence of arbitrary fixed H + a weak law on prescribed banks has not been shown to force sufficient cold branching entropy on a real physical partition or suitably weighted atlas. Greedy induced embedding failure can isolate a rare pair of candidate subbanks; their width may be exponentially tiny in the original age, and isolating them as a branch can incur (s+xi) times its log-width. Repeated ad hoc local partitions on different carriers cannot be added using (294.12); the tree must be real and laminar in physical labels. Conversely if a proposed construction does generate this actual tree/entropy surplus, it gives a strict original contradiction or a paid same-bank AP-positive branch. No proof of the required tree for arbitrary H, no general NRW/EH closure or new agents.
