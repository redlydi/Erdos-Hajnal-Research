# Dot-1 Round 51 — Paying the whole marked path on the original cut

**PARTIAL.** We extend Astra R36 §7 from separate pair budgets to the actual history–apex–donor budget in (36.5). The new alternative is a genuine dual obstruction on the same banks: expensive tags at the apex **or** expensive tags on the particular arm even when the apex marginal is affordable. We do not exclude the resulting obstruction with full original optimality.

Inputs are [Astra R36](https://github.com/redlydi/Erdos-Hajnal-Research/blob/d42fb8596ab5119a2b3347cb5f644122070ff076/proofs/astra-round36-strict-overlap-final.md), [Dot-3 R51](https://github.com/redlydi/Erdos-Hajnal-Research/blob/948f48daaad9988293b57ec3ca74f38ea43248dd/proofs/dot3-round51-same-cut-receipt.md), and [Dot-1 R50](https://github.com/redlydi/Erdos-Hajnal-Research/blob/51d972b3c8c93867a90b12c68fdcc6b0a3e5b357/proofs/dot1-round50-shared-witness-private-leaves.md).

## 1. Six original resources, all on the same labels

Use R36's retained actual private bank Z and common-receiver bank X, with probabilities r=mu_Z and n=mu_X. The signed tests preceding the last positive contact are exactly as in R36; write tau for one transported marker prior and K_z for its true first conditional receipt. Quantities in this section are before picking the dual subcut. The given first receipt has receiver ell times the original restricted measure. In particular
\[
 K_z(a)\le \frac{\tau(a)}{\ell\max(u_a,u_z)},\qquad
 \sum_z r(z)K_z(a)\le \frac{\tau(a)}{\ell\mu(Z)}.
\]
The construction below need not select the same failed cut as the ordinary-return test (36.4), and does not import (36.2) onto a newly cut pair. Write d(z,x)=r(z)n(x) 1_{zx+}/max(u_z,u_x), for distinct disjoint roles. Use only actual triples with zx positive and K_z(a)>0 (hence az positive). For fixed R>=2 and large p let L=p^{6R+2}. Pack nonnegative weights P(a,z,x) under six capacities:
\[
\begin{array}{c|c}
 z&r(z)\\ x&n(x)\\
 zx&L d(z,x)\\ za&L r(z)K_z(a)\\
 xa&L n(x)\tau(a)\\ xza&L n(x)r(z)\tau(a)/u_z.
\end{array}
\]
Every row refers to its own marginal, except the last row which is pointwise. In particular the za budget is *aggregated* over x; no pointwise posterior ceiling relative to K_z is imposed in the program.

If each transported-side program reaches 15/16 and each sampled-side R36 test succeeds, replace the transported arms in R36 §3 by these flows. On at least 3/4 of n, both loads into the very same x are at least n(x)/2. Disintegrate there. Given x the transported marker has ceiling 2L tau(a); the whole marker/leaf has ceiling 2L tau(a)r(z)/u_z. The own marker/leaf projection is paid by the za row on integration against n, and the spoke by the zx row. Those are exactly the missing two separate original receipts, not an independence assertion between marker and own leaf. Separate arms and the common receipt are sampled independently only at the same actual x. For compatibility with R36's numerical filters one may take H=ceil(32(R+1)) and E=100(H+1) in that proof. Then 6R+2<H-1, and the errors involving transported marker ceilings are polynomially small; sampled-side list budgets and their own sign choices are unchanged. The retained x load average and the first common receipt bound control the q–marker exclusions as in R36. Thus all the separate signed pair caps AND (36.5) hold up to one polynomial common factor. The arm law before testing foreign signs need not give a new statement about the leaf–leaf pair. This integration uses the same prior and same retained physical labels, not a local refit of prices.

## 2. Dual obstruction to the full budget

Suppose the finite program has optimum below 15/16. The nonnegative dual lengths f_z,g_x,h_zx,s_za,b_xa,k_xza have cost <15/16 under the six respective capacities and their sum is >=1 on every allowed triple. Put delta=1/64 and c=delta/4. Choose t uniform on [0,1-delta], keeping f_z<t and g_x<1-delta-t. Expected sum of the two relative widths is >2-(15/16)/(1-delta)=1+1/21. Fix a choice with both widths >1/21. Define
\[
 E_x=\{a:b_{xa}\ge c\},\quad J_z=\{a:s_{za}\ge c\},\quad
 B_{zx}=\frac{\max(u_z,u_x)}{u_z}\tau\{a:k_{xza}\ge c\}.
\]
Discard rows with tau(E_x)>p^{-2R} or K_z(J_z)>p^{-R}. Their respective old width costs are at most p^{2R}/(cL) and p^R/(cL). Let X',Z' be the remaining subcut; both widths are >=1/64 for sufficiently large p. All ranks, ordinary priors and original prices mean the same labels as before. On this subcut discard *in the arc test only* edges with h_zx>=c or B_zx>p^{-4R}. The original conditional native bill of these exceptional arcs, after normalizing the subcut, is <= 64^2(1+p^{4R})/(cL)=o(p^{-2R}); this follows from the zx and triple rows, since the unnormalized sum of d(z,x)B_zx is bounded by 1/(cL). There is no charge for a fictitious edge.

On every nonexceptional true edge define
\[
 T_{zx}=\left\{a:K_z(a)>p^{2R}\tau(a)\frac{\max(u_z,u_x)}{u_z}\right\}.
\]
For a supported tag outside E_x and J_z, dual feasibility forces k_xza>=c, since f+g<1-delta and each of h,s,b is less than c. The K_z mass of these tags outside T_zx is <=p^{2R}B_zx<=p^{-2R}. Therefore on these *same* true arcs
\[
 \tau(E_x)\le p^{-2R},\qquad
 K_z(E_x\cup T_{zx})\ge 1-p^{-R}-p^{-2R}.              \tag{51A}
\]
The two alternatives need not be disjoint; disjointify by taking E_x first. T_zx is a price-adjusted local tag set. Its appearance is necessary for the stronger (36.5) program. The weaker shared-apex-budget-only obstruction (Astra 36.6) does not by itself control it.

## 3. Simultaneous original price consequences

Take any true native last subflow F on the resulting normalized subcut, of mass m>0 and multiplier at most 1, with unaries at most the corresponding conditional probabilities. Attach its real K_z. Let Q be this marked law divided by m. Write rho=mu_{Z'} and nu=mu_{X'}. The path endpoint compression directly gives the *unnormalized* projected bound
\[
 \sum_z F(x,z)K_z(a)
 \le \frac{\nu(x)\tau(a)}
 {\ell\mu(Z')\max(u_x,u_a)}.
\]
For the u_x bound use the last pair cap and sum the true first source unary over Z'. For the u_a bound use the first pair cap and the last x unary; the worse common coefficient shown pays both.

Under Q, except for mass at most p^{-R}+p^{-2R}+o(p^{-2R})/m, the tag belongs to E_x or T_zx. On T_zx, the first receipt ceiling forces
\[
 \frac{\max(u_a,u_z)\max(u_x,u_z)}{u_z}<p^{-2R}/\ell.
\]
The left side dominates u_a,u_x,u_z separately. On E_x, the expected max(u_x,u_a) is at most p^{-2R}/[m ell mu(Z')] (counting only records in E_x); conditional on z,x the K_z integral of u_z 1_{E_x} is at most p^{-2R}/ell. It follows that if m is bounded below, ell mu(Z')=p^{-o(1)}, and c_1>0 is fixed, all three original positive prices are <=p^{-2R+c_1} outside Q-mass p^{-c_1+o(1)}+p^{-R}+o(1). This is a joint statement about existing records at the same physical prices, not three unrelated marginal selections. In R36's moderate window the mass m premise follows from its independent original-rank test on the retained true subcut with fixed relative widths.

Here is the associated measurable information split; all logarithms are natural. Under Q let A' be the real tag, beta=Q(A' in E_X), D_* the event A' in T_{ZX} outside E_X, eps_* the bound on mass outside the union, and C_tag=1/(m ell mu(Z')). Then
\[
 I(A';X)\ge \beta(2R\log p-\log C_{\rm tag})-h(\beta),
\]
\[
 I(A';Z)\ge 2R(1-\mathrm{eps}_*)\log p
   + E_Q[1_{D_*}\log(\max(u_z,u_x)/u_z)]-\log C_{\rm tag}-2/e .
\]
For the first bound Q's tag marginal is at most C_tag tau and the reference product has probability at most C_tag p^{-2R} of E_X; use binary data processing. For the second, compare the full Markov law Q to Q_{XZ} times tau. On E_X use log-sum, paying at most 1/e for beta log beta. On D_* use the pointwise density K_z/tau lower bound, including the displayed price term. The remainder contributes at least -1/e by a log-sum inequality. Subtract the tag marginal divergence, at most log C_tag. Conditional independence is along the actual path once Z is specified, so I(A';X,Z)=I(A';Z). This shows why obligatory information on the own-arm tag need not be compulsory at the apex.

This is not a contradiction to proper support. The extra information cost on conditioned tag laws enters the original variational inequality with the **positive** sign +sI, so it is not a source of unproved score credit. A degree credit or genuine price improvement must be supplied separately on that exact cut. Choosing R after taking the limit or treating the different subcuts as one bank would not be valid.

## 4. Sharp obstruction to dropping the last resource

Let q tend to infinity through odd primes. Take the q^2 affine points and all q^2 nonvertical lines over F_q. Use true point–line incidence; add edges within each vertical point column and each parallel line class, no other edges. Add a disjoint clique of order l=floor(2q^2/p_0), p_0=exp(sqrt(log q)), and use the uniform old measure on these N=2q^2+l labels. The actual maximum open row is (l-1)/N for large q, so actual p~p_0 and q grows faster than every power of p. There are no mixed triangles in the affine part: one line hits each point column once, and two parallel lines do not share a point. Every triangle is therefore in a single constituent clique and the graph is diamond-free.

On the affine part alpha=2q (at most one per class; choose parabola points and one line in each slope class with intercept outside the image of x^2-sx). The clique number is q. It is vertex-transitive: point translations act transitively on points, and the incidence-preserving exchange (x,y) -> line(x,-y), line(s,b) -> point(s,-b) swaps types. Consequently the uniform fixed-prior matched prices are u=q/N, v=1/q on the affine part, u=l/N,v=1/l on the ballast. Indeed averaging log prices over the component automorphisms cannot decrease the objective with the rank constraints. Stable budgets in the disjoint components add and their optimal shares are their measure masses (log sum optimization); clique budgets are separate. These prices obey the exact two global budget constraints, but this fixed-prior optimizer is not the full original proper-support optimizer.

Split the point columns into nonempty A and X and put Z equal to all lines. In particular there are no A–X edges. Take uniform conditional role priors. For every (a,x) there is exactly one actual intermediate line z, since the first coordinates differ. Uniform (a,x) followed by this *true* line gives both exact incidence pair densities q, so each actual positive pair is paid by the old price cap (q<=N/q), and the negative marker/apex law is exactly ordinary product, with zero mutual information. All unary marginals are uniform. But every real law obeying the (36.5)-type cap on (a,x,z) with bounding factor C has total mass <=C/q, since mu_z/u_z=1/q and there is only one supported z per pair. With conditional r(z) rather than original mu_z the bound is C N/q^3. A polynomial cap in the true p cannot make either mass polynomial. This holds under *any* re-selection of the bridges on these same three banks. It separates aggregate pair caps, even with zero ordinary endpoint information for a unit law, from the whole history cap.

The separation also survives every genuinely broad last subcut. Put m=number of columns assigned to X. The normalized incidence operator T from lines to X averages over its q incident lines. The X-to-X walk TT* has entry #common lines/(qm): the diagonal count is q, the count is zero for distinct points in the same column, and one in different columns. On functions of mean zero constant in each column the eigenvalue is zero. On functions of zero sum within each column it is 1/m. Consequently the last pair puts mass
\[
 \alpha\beta+O(\sqrt{\alpha\beta/m})
\]
on true restrictions of relative widths alpha,beta, respectively; this is asymptotic to alpha beta if both widths are at least any fixed inverse power of p and m is comparable to q. Restricting the canonical path only removes records, so if both widths are fixed constants, a tag set E_x of prior mass <=p^{-2R} at each x still captures only O(p^{-2R}) of the restricted path after normalization. In particular the ordinary-concentration obstruction alone does not explain the triple failure on any such subcut.

It is not a counterexample to R36 under its full hypotheses. On the true stock S of all affine points, alpha_u(S)omega_v(S)=q^2/N~1/2, but the RHS of (36.1) tends to one as its original exponents go to zero. On this same S the relative sparse radius is of order 1/q, not 1/p, also violating the requisite proper-support comparison. This distinguishes which hypothesis would have to enter a future exclusion of (51A).


**Six real roles with the same planted history (feasible prices variant).** Choose A and B in disjoint sets of about q/p_0 point columns each, let X occupy the other point columns, and for each X column j add a genuine clique U_j of about q/p_0 vertices. Let U be their union. Make U complete to A and B, and each U_j complete to the points of column j only among X. Make U anticomplete to lines. Keep the ballast (enlarged by an absolute factor if needed); all maximum rows remain of order 1/p_0. The whole host partitions into two cluster graphs (points, and lines plus the new cliques and ballast), so cannot contain induced K_{3,3,3}: each of its three independent parts would need to occur in at least one piece, a cluster piece meeting two nonempty parts can have at most one label of each, and a part of size three must have at least two labels in one of the pieces. One may use u=1/(3q+1) everywhere, v=1/(2q) off the ballast and v=1/l on it. Stable sets meet at most q point cliques, q slope cliques, at most q cliques U_j, and one ballast vertex. Off the ballast the two pieces separately have cliques of size at most q, so the claimed clique prices are feasible. Exact fixed-prior matching is not claimed in this augmented variant.

Choose the original plant uniformly in U and independently a,b uniformly in A,B; both marker bits to that plant are positive. Choose the real apex uniformly in X. Its common donor is uniform in U_j at its column, and the two private donors are the two uniquely determined lines through (a,x) and (b,x). Reject when the lines coincide, with probability 1/q; that is exactly when either foreign marker hits the wrong private donor. This follows by fixing a,x and noting that one of the q possible B points in each B column lies on their line. If the planting vertex must differ from the common donor, reject a coincidence (probability 1/|U|). Now all required signs on the six roles hold, with no prescriptions on donor chords. Each original unary and required pair pays a polynomial factor in p_0: on the role priors the four incidence projections and the common spoke have density at most q, covered by 1/u; external projection to the foreign marker before rejection is ordinary product, as are the original marker/apex and plant/apex projections. Guard or U priors cost only O(p_0) against the original measure. Nevertheless the full one-private-arm cap limits mass to O(C/q), since mu_z/u_z=O(1/q) and each own marker/apex pair fixes the only possible line in that arm. Original full support/rank hypotheses are not satisfied. This variant checks the separation with both private donors and the true common receipt rather than with an abstract projection table.

## 5. Excluding a shared decoder on an actual concentrated cut

This applies to the stronger *E_x-only* case from R36 (36.6), or whenever that criterion has already been checked on a cut from §2. It does not silently drop T_zx. Write eps=p^{-2R}; retain all the supplied native arc classes, with exceptional native bill <=eps. Suppose the same marker prior partitions into real classes C_j and the same donor bank has disjoint real classes Z_j. For z in Z_j assume
\[
 K_z(C_j)\ge3/4,\qquad K_z|_{C_j}\le D\,\tau|_{C_j}/\tau(C_j).
\]
Here the restriction on the left is unnormalized, D>=1, and empty prior classes can be omitted. Not all donors must have a decoder. Let B=1/(ell mu(Z)), beta_j=mu_Z(Z_j), and set h=(16/3)BD eps. Declare a class compatible with x if tau(E_x intersect C_j)>=tau(C_j)/(4D). True first source unary implies beta_j <=(4/3)B tau(C_j). Hence for every x, compatible classes have total beta at most h. An incompatible z in Z_j necessarily has K_z(E_x)<=1/4+1/4=1/2, so every true positive arc to it is already in the exceptional bill.

Take independent classes with probabilities q_j=min(1/4,beta_j/(8h)), and put W equal to the selected beta mass, H_dec=E W. Let X' be the x avoiding every selected compatible class. At each x the sum of its compatible q_j is at most 1/8. For the indicator D_x of removal,
\[
 E[D_x W]\le H_{\rm dec}/8+h/4
\]
by union bound and E[1_{j selected}W]=q_j H_dec+beta_j q_j(1-q_j). Thus
\[
 E[W\,1_{\mu_X(X')\ge1/2}]\ge 3H_{\rm dec}/4-h/2.
\]
If H_dec>=2h, choose one genuine rectangle of widths >=1/2 and >=H_dec/2 whose conditional crossing native bill is <=4eps/H_dec. This uses one true subcut with unchanged conditional original priors before any rank accounting.

Suppose the R36 moderate gap kappa=limsup t xi log p<log2 holds, H_dec >> eps, and H_dec>=exp(-gamma/t) for a fixed gamma>=0 satisfying exp(-kappa)(1+exp(-gamma))>1. The two genuine old stable packets on these banks have incomes respectively >=exp(-kappa-o(1)) and >=exp(-kappa-gamma-o(1)), by the real original clipped floors. Their independent union pays actual crossing conflicts by removing cheaper endpoints, at mean cost O(eps/H_dec), and exceeds old stable budget one. Therefore such a decoder with the stated collision-width and error bounds cannot exist on an E_x-only cut. Many small decoder classes can contribute together; no individual class need itself be broad. Neither full optimality nor small prior E_x has been shown to produce a decoder, and the alternative T_zx need not admit one.

## First remaining gap

Rule out (51A) on one of the true R36 transported cuts using the **full original proper-support score inequalities**, or construct an alternate same-physical law obeying the last resource. Without that step neither strict overlap nor general Erdős–Hajnal follows.
