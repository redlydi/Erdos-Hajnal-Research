# Round 158 — Role-preserving branching is not a consequence of a cold native cut

**OBSTRUCTION to a recursive shortcut; Narrow-role width OPEN.** R157's direct cold-cut rank debit is valid. But recursively consuming it while retaining BOTH original required roles is a distinct hypothesis. Here we prove a sharp physical separation obstruction: in the exact reduced prime H-free optimizer family of R153, the initial required-sign cut is cold with a genuine weak pair law, yet every sufficiently cold, balanced, high-retention binary split of its union must separate the two roles. It destroys almost all of the original same-child weak pair law. This is not a counterexample to the full logcard owner (R154 expressly excludes that family there). It identifies the burden of the first new extraction step rather than purporting to prove arbitrary fixed-bank width.

Synchronization Dot1 25959c0695e9629d0d63e0ba7841588c6ee2fe3a; Dot2 c55babbb21dccf959f87891b66cedc0208049362; Dot3 7ad3996c51c3c1a8dd3a0501dd6d42dacf872002; Astra ecf48ad81dbc9edee5c2d0837d2c6e757a92ca9b. Inputs: actual R153 construction and R154 exclusion, R157 exact cold-cut score payment. No new agents, Codex or Lean.

## 1. Exact physical split bookkeeping for the original two-role obligation

Let sigma,tau be actual probabilities on disjoint X,Y, f an actual weak required-sign pair law of total one with EXACT marginals sigma,tau. Let nu=(sigma+tau)/2 on W=X union Y. Required sign e uses conflict price w accepting the opposite sign (R157 orientation). Suppose split into actual disjoint C,D with possible deleted complement; require nu(C),nu(D)>0. Write C_X=C intersect X, etc. The original prescribed weak law retained in the two children is exactly
    F_keep=f(C_X,C_Y)+f(D_X,D_Y).                         (158.1)
If a branch contains no real representative of one role it cannot count as a continued original two-role embedding task, despite being a legitimate child in the rank comparison. If both retained children have positive weak law, their genuine sublaws must be restrictions of f, or a separately proved same-owner replacement; no reconstruction from separate marginals.

Since original marginals are exact, F_keep<=min(sigma(C_X),tau(C_Y))+min(sigma(D_X),tau(D_Y)). Also
    1-F_keep = f(pairs with a deleted endpoint)
                    + f(C_X,D_Y)+f(D_X,C_Y).
No overlap of terms; the first counts a pair even if both endpoints deleted only once. In particular approximate obligation preservation requires low f-boundary plus low literal native cut, two different measures.

To state the positive direction with exact price bookkeeping, define B_X=sum of sigma(x)sigma(x')/max(w_x,w_x') over literal required-sign pairs C_X x D_X, and B_Y similarly with tau. Define B_cross to be the sum of sigma(x)tau(y)/max(w_x,w_y) on required cross arcs C_X x D_Y and D_X x C_Y. Then for actual conditional priors nu_C,nu_D on split children the total native arc cap is exactly
    (B_X+B_Y+B_cross)/(4 nu(C)nu(D)).
Thus if nu(C),nu(D)>=alpha>0, native maxflow between C,D is <=(B_X+B_Y+B_cross)/(4 alpha^2). This is an upper bound on the actual literal cut, not a path or meta graph.

For example start with a genuinely cold original native cut, Gamma<=g. Its exact mincut leaves actual A subset X,B subset Y with sigma(X minus A),tau(Y minus B)<=g, raw original capped cross sum on A x B <=g. If two actual within-role splits of A,B are found with B_X,B_Y<=r and all four pieces have positive original mass sufficient for balanced combined children, then either alignment of the two splits gives an actual descendant cut of native cap <=(2r+g)/(4 alpha^2). The cross term counts only a subset of A x B, once. Of the two alignments, at least one retains >=(1-2g)/2 of the ORIGINAL weak law f, because together the two diagonal unions partition A x B, whose f-mass>=1-2g. This does not imply both children retain comparable f mass; one could carry almost everything. It demonstrates the additional measurable input needed for another same-role cold step: low BOTH within-role charges and adequate original law alignment. Neither follows from the initial native coldness.

## 2. A fixed-base expansion estimate on actual lex powers

Let Q be a fixed connected graph on N>=2 labels, with positive probability vector mu, m0=min_i mu_i>0. Let F_k=Q^[k] be its actual lexicographic powers, nu_k=mu tensor k. For arbitrary actual disjoint A,B subset V(F_k), assume both nu_k(A),nu_k(B)>=b>0 and nu_k(F_k minus (A union B))<=m0/4. We claim the true positive product edge mass across A,B is at least
    c(Q,mu,b)=min((3m0/8)^2, (b/N)(3m0/8))>0.           (158.2)
No internal structure of the cells beyond first-level substitution is used.

Proof. Write a_i,b_i for the actual nu_k masses of A,B inside the first-coordinate cell i of original mass mu_i, so a_i+b_i>=mu_i-m0/4>=3mu_i/4. Color each cell by whichever of a_i,b_i is larger (break a tie arbitrarily). If both colors occur, connectedness of Q supplies an actual base edge ij of different colors. Its cross pairs give the product lower bound (3m0/8)^2, since a_i>=3mu_i/8 and b_j>=3mu_j/8 (or swapped), and that base edge is complete between cells. If all cells have color A, some i has b_i>=b/N. Choose an actual base neighbor j of i (connected graph N>=2); a_j>=3mu_j/8 gives the other bound. The all-B case is identical. The bound also holds for k=1 by the same cell proof. It need not hold without the high-retention assumption: one can choose two isolated-from-each-other top cells in a noncomplete Q. QED.

## 3. Apply to the exact reduced R153 prime optimizer without altering its vertices

Recall R153's actual finite base Q0, N labels, positive mu, feasible u0,v0 and exact fixed-price power comparison at d0<1:
    sum_i mu_i (a_i b_i/(u0_i v0_i))^(1/d0)<=1
for every feasible true trial pair. Q0 is connected: otherwise actual old stable ranks U_j of its connected components have positive sum<=1, and trial scaling stable price on component j by 1/U_j, keeping clique price there, zero outside, gives mu(component j)<=U_j^(1/d0). The sum is strictly less than one for >=2 positive U_j, contradiction. Complement symmetric. This rechecks the needed connectedness of the BASE, rather than importing a property of the final quotient back to the base.

R153's actual prime optimized representative graph G_k contains two disjoint cofiber banks X,Y, arising from two nonadjacent distinct top labels, with common actual index set E_k of original inner product mu tensor k mass 1-o(1) (exponentially close to one), omitting the fixed guard index. Each bank's true induced adjacency on its retained labels is exactly F_k[E_k], because only the outer intermodule equal-index pairs were twisted, and the actual representative graph retains the literal core adjacency. There is a genuine weak matching law f_k with exact identical-on-index marginals sigma,tau, equal to normalized restriction of mu tensor k to E_k on each role, mutually distinct actual vertices. R153 proved the original required-POSITIVE native maxflow on this pair <=C exp(-ck), with real old u-price, uniformly broad original unary caps and exact reduced fixed-price optimizer and hereditary floors. Forbidden H is one fixed graph, prime actual G_k, not a growing target. We use exactly these priors and actual labels; no further contraction, measure transfer or extra edge edit.

Fix constants beta in (0,1/4) and delta in (0,m0/8], where m0=min_i mu_i. For all sufficiently large k the omitted inner product mass <=m0/8 and <=1/2. Consider ANY actual disjoint child split C,D of W=X union Y satisfying rolewise high retention
    sigma(C_X union D_X)>=1-delta,
    tau(C_Y union D_Y)>=1-delta.                         (158.3)
If one original role, say X, has both sigma(C_X),sigma(D_X)>=beta, these two genuine index subsets have mu tensor k masses >=beta/2 and missing total mass <=delta+omitted mass<=m0/4. By (158.2) their same-role actual positive product edge mass measured under sigma x sigma is at least c(Q0,mu,beta/2) (normalization on E_k can only increase the counted mass compared to original product). True adjacency inside X in G_k agrees on these indices.

With nu=(sigma+tau)/2, conditional product on C,D therefore has true POSITIVE mass >=c(Q0,mu,beta/2)/(4 nu(C)nu(D)) >=c(Q0,mu,beta/2)/4. On actual positive pairs take the product sublaw nu_C(x)nu_D(y), zero elsewhere. Its genuine row and column caps hold by probability summation, and its actual native arc caps hold because max(old u_x,old u_y)<=1. Thus
    Gamma_positive(nu_C,nu_D) >= gamma_* :=
                                      c(Q0,mu,beta/2)/4. (158.4)
Analogous if Y has both pieces >=beta. This is a true positive *direct* arc lower bound, not an abstract index return or path.

Theorem. In exact R153 reduced optimizer family, for all sufficiently large k, initial actual bank pair has exponentially cold required native return with genuine fixed-H cofiber weak matching law. But every actual child split obeying (158.3), nu(C),nu(D)>=beta, and required positive native Gamma<gamma_* must assign opposite dominant roles to C,D, and retains in its two children's original same-child weak laws mass at most 2 beta.

Indeed (158.4) implies for each role at most one side has mass >=beta; since (158.3) retains >2beta, exactly one such side. If both roles choose the same side, the other child has mixture mass <beta, contradicting balance. Hence (up to swap) sigma(D_X)<beta, tau(C_Y)<beta. Actual weak pair retention (158.1) is <=tau(C_Y)+sigma(D_X)<2beta. This is independent of k and applies even when the initial Gamma is exponentially smaller than gamma_*. In particular no high-retention balanced cold recursion can carry the original weak two-role obligation into both children or even keep most of its total input history. The exact R157 rank gain is valid, but its cold descendants do not come for free.

## 4. Limits and integration

This is an obstruction to deriving an obligation-preserving second cold split solely from a genuine initial weak pair law, exponentially cold native, stationary/reduced exact joint price optimum, prime fixed-H-free carrier and inherited small-atom rank floors. R154 already proves these particular graphs cannot be full selectable R65 logcard optimizers asymptotically; we do NOT claim a counterexample to that stronger premise or to general EH. That positive R154 exclusion now has a precise consequence: a proof using a recursive cold-split strategy must exploit full comparisons to force low *jointly usable* internal required-sign charges, or pay for failure of such a split on the original designated banks. The native coldness cannot certify the necessary inside-bank separability by itself. A merely warm internal cut can be worthless for the original roles.

Part 1 supplies a rigorous conditional continuation mechanism with no false independence: if actual within-role partitions with low raw native budgets and sufficient weak-law alignment are found, a cold mixed split is valid; absent them, the exact original potential R157 must be paid by a different mechanism. The full score comparisons may exclude the expansion obstruction even on narrow banks, but R154 and R155 require global/tensor structure and do not yet establish that local fact.

Analytic audit: connectedness of Q0 from its own original power comparison; first-coordinate product proof uses actual complete base edges and actual measure fractions; R153 common-good core adjacencies preserved by representative choice; omitted mass threshold uniform for fixed mu,beta,delta; product subflow fits both unary and arc caps at old prices <=1; orientations positive as in R153; exact disjoint role law retention from actual marginals, not independent pair estimates. No Lean/new agent. This refutes only the indicated intermediate recurring-split principle under reduced assumptions.

**First remaining implication:** prove on full original optimizer that a cold prescribed pair either supplies genuine original-law-preserving internal splits with measured budgets enough to use R157 recursively, or that its inseparability forces direct native return or strict full score gain on those banks. This remains OPEN. Neither NRW nor general EH has been proved.
