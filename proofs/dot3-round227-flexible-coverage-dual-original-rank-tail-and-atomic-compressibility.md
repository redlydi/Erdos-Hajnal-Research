# R227 — Flexible-coverage duals on the original optimizer: all-stock rank-power bounds and a fixed-H atomic compression theorem

PROVEN new restrictions on R226b's actual coverage dual, from the original R219 optimizer and Astra CP16's finite-target no-lift test. In particular very high dual gain multipliers cannot live on a diffuse real stock: fixed-H unliftability forces an explicit atomic concentration/peeling alternative. PARTIAL for EH. This round uses the genuine fixed-H stabilized hereditary class, not just finite arbitrary graph accounting. No R35 or R64 transfer.

Verified starting heads 2026-12-26 09:17 UTC: Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Dot3 fc4f31ba047cb39fee28a5da96d25c900433fcf8, Astra ab3b9e2254190dfd74c034d265cd246c7639e068, Grok 02608ab3b22116892de8d1c510f055d47477b3f9. Re-read Astra CP15, CP16 original proofs. No new agents, no Lean. CP16's selection of the hereditary subclass and both forbidden relaxed-lift types must occur BEFORE selecting the R219 owner; this is exactly the admissible route from hypothetical minimum-order bad H, not an extra assumption on a retrospectively chosen owner.

## 1. Put the fractional coverage dual back into actual old rank comparisons

Fix any homogeneous-cell partition and any actual representative assignment as in R226b. Work in one summing sign. Write U_i=C_i minus {r_i} for nonempty summing-cell nonrepresentative stocks, w for the original summing price (u in stable sign, v in clique sign), vbar for the other original price, g_i=w(U_i)>0. These disjoint U_i are physically fixed. Let F_r be the R226b graph of actual flexible conflicts and theta its exact max-min independent coverage. Fix a minimizing dual lambda in (226b.2), sum lambda_i=1, and define the actual multiplier
   R_i=lambda_i/(theta g_i),   R(x)=R_i for x in U_i.          (227.1)
Set R=0 off the U_i. Theta>0 because a whole U_i is independent in F_r. Crucially every actual compatible sign-packet on the U_i is independent in F_r, since its edges are a subset of real incompatible pairs. Thus Rw on the original graph (zero outside these U_i) is a genuinely feasible price vector for its original sign:
   sum_{x in K} R(x)w_x <=1 for EVERY actual original compatible packet K.
This uses the dual optimizer, not a min-max relation between unrelated selected banks. It does NOT treat F_r as H-free.

Let c_i=m(U_i). Exact fixed-prior first-order optimality of the corresponding old original price w gives
   sum_i c_i R_i <=1,    sum_i g_i R_i=1/theta.              (227.2)
For the inequality, interpolate between old feasible positive w and Rw (possibly zero on other labels) at small positive interpolation parameter. It remains feasible, and the derivative of the old log-price objective at zero is sum m_x(R(x)-1), which must be nonpositive. This is also immediate from the original saturated price-packet law m_x=w_x Pr(x in K_old). No price scaling on a different carrier. The second identity is the normalization of lambda.

On every nonempty actual T contained in {R>0}, write B(T)=max compatible packet weight for the OTHER old price (on T). Restricted Rw and vbar/B(T) are feasible on T. T is a true proper stock since the original representatives have been excluded. For q=s0=s-2tau the full R219 score on T with arbitrary rho supported there is <=0. Since the smaller signed closed energy is <=1 and each true row-entropy Phi<=H(rho), its score is at least
   q H(rho)+E_rho log(R(x)u_x v_x/B(T)).
Taking the Gibbs maximum proves the exact **all-stock old-product power bound**
   (sum_{x in T}(R(x)u_x v_x)^{1/q})^q <= B(T).               (227.3)
There is no maximum atom regularity hypothesis. The entropy term here has the correct effective exponent q, NOT s or a surrogate reference exponent. With R219's old both-sign fields (219.2) one can retain the exact stronger invoice for every such rho:
   eta + E_rho log R + log(1/B(T))
    <= q D_KL(rho||m)+xi log(p min_sigma D_sigma(T,rho))
       -2xi(p E_rho c^+-1)-tau sum_sigma(E_rho r^sigma-1)
       -tau sum_sigma E_rho log(c_x^sigma/c_{T,x}^sigma(rho)).   (227.4)
Indeed substitute these trial prices in (219.4); this is the same original graph, same old row fields and original proper-score comparison. Positive supports only, with boundary choices treated by actual restrictions. There is no assumed conditional feasibility of an independently chosen new optimizer.

For example with b_i=sum_{x in U_i}(u_x v_x)^{1/q}, B_U the other old rank on union U, (227.3) yields the following closed quantitative lower bound in the dual game:
   theta >= [sum_i b_i (lambda_i/g_i)^{1/q}]^q / B_U
          >= [sum_i g_i^{1/(1-q)} b_i^{-q/(1-q)}]^{-(1-q)} / B_U.
                                                               (227.5)
For zero dual coefficients take support only and increase B(T) to B_U. The minimization over the simplex follows by Holder, or differentiation of the strictly convex positive power sum. Every b_i>0. The minimizing value of sum b_i (lambda_i/g_i)^{1/q} is [sum (g_i b_i^{-q})^{1/(1-q)}]^{-(1-q)/q}. Thus (227.5) holds independent of how the dual lambda was selected. It may be small when there are enormous numbers of old low-mass summing cells; it is not asserted polynomial in p.

## 2. Use the actual fixed-H no-lift obstruction, not just rank floors

Use the stabilized bad hereditary class of CP16 §1 before R219 selection (Cinna Davis finite relaxed-lift theorem, as audited in R220). Fix an old-row threshold L>2 and the actual region A={x:c_x^+,c_x^->=p^{-L}}. CP16 §2 derives on every nonempty T contained in A
   P(T)>=K m(T)^q Y(T)^(-xi),
where q=s0, K=exp(-2xi-2tau)p^{-xi-2Ltau}, Y=min actual conditional signed closed energies. It uses no rank inheritance from a new owner. Let the fixed CP16 data be D,C0,Z_*, b,k, and L0=log(2k/b)>0. For every q<r<1 the rigorous no-lift test (16.2) is:
   Z=max{Z_*, [P(T)/(K m(T)^q)]^(1/xi)};
   M_T/m(T)<=Z^(-C0-xi/(r-q))
      implies Z^(-D r)<=r L0.
Here M_T=max original m_x in T. The crucial input is the already forbidded finite relaxed lift in the class, plus EH of the fixed omitted proper type, not a polynomial Rodl assumption.

Take any r with q<r<1, 2rL0<1, and
   Z_c=(2rL0)^(-1/(D r)) >= Z_*,
   N=Z_c^(C0+xi/(r-q)).
All these quantities are explicit for the fixed H selection and old parameters. For t>0 put A_t=A intersect {R>=t}, and a_t=(t K Z_c^xi)^(-1/q). For ANY nonempty actual T subset A_t with width c=m(T),
   t P(T) <= B(T)                                         (227.6)
because Rw is feasible on the original graph and R>=t on T: its true old summing rank is <=1/t. Consequently:

**Fixed-H dual multiplier tail theorem.** Every such T with M_T/c<=1/N obeys
   t K c^q Z_c^xi < B(T) <=1.                             (227.7)
Equivalently, if c>=a_t (or the sharper B(T)^(1/q) a_t), that T must have an original atom larger than c/N.

**Proof.** If the first inequality failed, then P(T)/(K c^q)<=Z_c^xi by (227.6). With Z_c>=Z_* we get Z<=Z_c. Its relative atom premise follows from M_T/c<=Z_c^(-C0-xi/(r-q))<=Z^(-C0-xi/(r-q)). But CP16 would yield rL0>=Z^(-D r)>=Z_c^(-D r)=2rL0, impossible. This is a true strict contradiction in the old fixed-H optimizer, using the original dual price feasibility (227.1), not independent banks or an uncontrolled inherited rank. All original carrier roles remain on A and the U_i. QED.

Thus even when t and the contributing cell widths are arbitrarily ancient, ACTUAL large dual multipliers are forced to lie in a small-mass actual stock or be non-diffuse at a precisely specified local atom scale. The no-lift test now constrains the extremal dual field for arbitrary cross-conflicted contractions.

## 3. Age-free atomic concentration and exact quantitative peeling

The prior theorem is hereditary over actual T within A_t; no positivity is assumed for an arbitrary conditional optimizer. Let w_t=m(A_t)>0. For any 0<delta<1, if delta w_t>=a_t, then the largest n=ceil(N/delta) actual atoms of A_t capture more than (1-delta) w_t. If fewer than n labels all are captured. Otherwise remove the n largest; every remaining atom is <=w_t/n. If the remaining mass c were >=delta w_t, its relative maximum atom would be <=1/(n delta)<=1/N, and c>=a_t, contradicting (227.7). All comparisons use actual labels and original masses.

Alternatively greedily remove the largest remaining label whenever residual width c>=a_t. At each such stage (227.7) forces its maximum atom >c/N, so after at most
   ceil(N log(w_t/a_t))+1
steps (if w_t>=a_t) the residual width is strictly below a_t, by c_{new}<c(1-1/N)<=c exp(-1/N) (N>1). This is an actual adaptive compression rule, independent of maximum/minimum ancient-atom ratios, rather than a bound on a fictitious quotient. It preserves all original labels in the discarded/residual accounting. In particular the ordinary tail bound using M_A=max_{x in A}m_x is
   w_t <= max(N M_A, a_t),                                 (227.8)
with strict a_t bound whenever w_t>=N M_A and w_t>0. If equality at both occurred the CP16 contradiction applies, so this weak <= formulation is safe. Note the a_t part gains factor Z_c^(-xi/q) over the crude hereditary rank-floor estimate, precisely because the forbidden physical lift enters the comparison.

For the hard small-q scaling choose r=2q, eventually 4qL0<1 and Z_c>Z_*:
   log Z_c=log(1/(4qL0))/(2D q),
   log N=(C0+xi/q) log(1/(4qL0))/(2D q).
CP15.1 gives M_A^q<=200 p^(-1+xi+tau) log(ep). The global CP16 consequence liminf q log p/log(1/q)>=1/D implies log N=o(log p/q), since q,xi->0 and log(1/q)/(q log p)=O_H(1). Therefore N M_A<=p^(-(1-o(1))/q). This excludes broad high-multiplier stocks, even after the extremely large local relative-atom cutoff; no polynomial absolute lower bound on old m_x was assumed.

In particular for a polynomial-wide actual T inside A_t (width >=p^-C with fixed C), eventually M_T/m(T)<=1/N; hence t< B(T) K^-1 p^(Cq) Z_c^-xi. If a multiplier t>=p^B with any fixed B>0, then for late q,xi and tau (the factor Z_c^-xi can only help), no such polynomial-wide T can occur. The high field is forced onto narrow actual substocks. This is an honest consequence of H-freeness through CP16 instead of only a formal rank norm.

## 4. Connection to R226b and exact remaining obstruction

The two-sign rank-payment entropy constraint is R226b (226b.4):
   eta+(1-s+tau-xi Cmax/d) H_* <= 2log 2
             + E_r sum_i(c_i^full-m_{r_i}) log(1/theta_r^sum).
R227 proves true fixed-H restrictions on each realized extremal theta field, including (227.3)-(227.7), (227.8) and the atomic compression certificate. They do NOT force theta polynomial by themselves. The exact normalization is 1/theta=sum_i g_i R_i, while the old-mass moment and the new structural tail theorem control sum_i m(U_i)R_i or subsets of that ORIGINAL MASS. The factors g_i/m(U_i) may be arbitrarily huge on ancient actual cells; it is not valid to turn m(A_t) into small total g_i on those same labels without proof. Small theta remains compatible with spreading lambda over sufficiently many tiny old-mass cells even if every high-field mass tail is tiny. None of the derived constraints forces a partition having large H_* and cheap flexible coverage. Multiplying the per-sign field estimates does not solve common-apex coupling. A genuine H-dependent mechanism to bound this total rank-to-mass loading, or to physically extract the funded relaxed lift around its obstruction, is still needed. This is now a precise remaining alternative at the original score, rather than treating a masked conflict graph as hereditary or assuming dual multipliers diffuse.

Analytic audit only: dual feasibility on every real compatible original packet, fixed-prior old-price derivative, proper-score Gibbs bound with q=s0, exact local CP16 hypothesis including relative atoms and two separate sign energies, strict factor 2 and local support peeling, and asymptotic N M_A using CP15 and (16.3). No finite simulation, new worker, or Lean claim.

Narrow-role width OPEN; Strict Overlap OPEN; Cyclic Consistency OPEN globally; EH OPEN.
