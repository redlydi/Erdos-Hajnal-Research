# R297 CP02 — Exact no-go for old-prior rare masks and the necessary scale of stable-packet unions

**PROVED obstruction to the trial mechanism, not to NRW or EH.** Parent e71dbbdc772a9db5fdd05f79a8f2fd1392265461. Audit of CP01 exposes a stronger elementary upper bound: old-prior witness stability on ultra-rare masks is automatic, irrespective of coldness. It must not be interpreted as a forcing argument. We also obtain a bound on the ENTIRE score of compensated stable-packet union masks, including arbitrary two-rank reoptimization and radius gain.

## 1. Old-prior mask test is automatically microscopic

Let T be any actual mask and change any subset of required sign pairs X–T to the opposite. Let z be the ORIGINAL opposite consumed-compatible rank as in CP01 (clique when red is deleted). Use its exact old saturated law J: z_i Pr(i in J)=m_i. Every J minus T is a true opposite-compatible packet in the edited graph. Therefore the P_T in CP01 contains the vector m off T, zero on T; in particular
  **dist_1(m,P_T)<=m(T)**                         (297.3)
with NO AP-coldness assumption, no H-freeness of edit and no original global graph optimizer required. CP01's stronger edited comparison remains correct but its old-prior hull test cannot force polynomial mass in the ancient regime.

More generally for ANY new positive z-price b feasible on the edited graph, averaging those actual J minus T gives sum_{i notin T} m_i b_i/z_i<=1. Writing a=1-m(T), weighted log-sum gives
  sum_{i notin T} m_i ln(b_i/z_i)<=a ln(1/a)<=m(T).
On T, b_i<=1 by singleton feasibility. Hence even WITHOUT a bounded logarithmic ratio,
  **sum_i m_i ln(b_i/z_i)<=m(T)+sum_{i in T} m_i ln(1/z_i).** (297.4)
Usual zero-mass conventions apply for empty off-mask. By old R35 product floor, z_i>=K m_i^s, so ln(1/z_i)<=xi(1+ln p)+s ln(1/m_i). If q_i=Pr(i in T)<=L m_i^(1-Bs) and (B+1)s<1, using x e^-x<=1 for x>=0,
  E positive maximal old-prior gain <= L[1+xi(1+ln p)+1] M^(1-(B+1)s).
Indeed m_i^(1-Bs) s ln(1/m_i)<=m_i^(1-(B+1)s), and sum m_i=1. This is p^-omega in ORIGINAL hard-atom regime for fixed B, polynomial L, both orientations. So changing only rare mask interfaces at unaltered m cannot prove a polynomial net opposite-rank gain even if the required cut is actually AP-hot. This exact obstruction is distinct from merely failing to find a price variation.

## 2. General two-part score upper bound (no fictitious cross compatibility)

Consider any actual graph W on disjoint nonempty S,T (possibly one empty, with limiting convention). Internal graphs are unchanged induced subgraphs of original allowed owner, cross signs arbitrary. Let prior weights d have positive masses a=d(S), b=d(T), A=a+b, q=b/A. For any feasible prices in W, old proper comparisons on S, T apply to the restrictions. The two component normalized log scores F_S,F_T may be taken as their independent exact optima. The whole score satisfies
  **A LOG(W,d/A)<= a F_S+b F_T+(s+xi)A h(q).**     (297.5)
This requires no H-freeness of the edited WHOLE W to prove the upper bound. Entropy decomposes exactly; prices feasible on W restrict to feasible prices on each part. Whole regularized radius y>= (a/A)y_S and >= (b/A)y_T because in EACH sign maximum row on W dominates the corresponding scaled row on the part, and largest atom also does; take min signs after these two inequalities. Consequently -xi ln y<=-xi[(1-q)ln((1-q)y_S)+q ln(q y_T)]. This proves (297.5), regardless of the actual winning orientation on either part.

If actual T is covered by r true stable sets (of the original sparse red sign), disjointize them into a true stable partition of size <=r. For every stable feasible u' on T, log-sum on the parts gives -E_{d_T} ln u'>=H(d_T)-ln r; clique price is <=1. Also -ln y_T<=H(d_T) since y_T>=max atom and Shannon entropy >= min-entropy. Thus
  **F_T<=ln r-(1-s-xi)H(d_T).**                  (297.6)
If T itself stable set use r=1. This bounds the exact BOTH-rank optimum, not only the old one.

## 3. Application to compensated union of original stable packets

Take r independent old saturated stable packets (u law), T=Y intersect their union. It need not be a stable set for r>1, but has the actual cover above. Each y has inclusion probability q_y=1-(1-m_y/u_y)^r. Assume r max_{y in Y}(m_y/u_y)<=1. Then
  r m_y/(2u_y)<=q_y<=r m_y/u_y.
Use compensated d_y=m_y/q_y on T, and d_i=m_i on ORIGINAL V minus Y, as in R296 CP08 widened to r packets. Remove any chosen actual labels (witness cover or further trim) and change only cross signs between the two parts. Let S,T' be retained parts, a=m(S)<=1, b=d(T'). Since d_y<=2u_y/r and u_y<=2/p,
  d_y<=4/(rp),   b<= (2/r) sum_{y in T}u_y<=2.
Here union counted once and each actual SAT packet has u-weight one. Consequently H(d_{T'})>=ln(rpb/4), possibly a negative trivial lower bound. If a>0, S is actual proper subset of original owner (Y nonempty), so F_S<=0. Apply (297.5)-(297.6) with t=s+xi<1 and A<=3. As A h(q)<=b[1+ln(A/b)] (including a=0),
  **A LOG(W,d/A)<= b ln(D/b),   D=e^t (3r)^t (4/p)^(1-t).**  (297.7)
If b=0 score<=0 by the actual S comparison. All prices and radius may be optimized arbitrarily. All interpart changes may be granted for free, so this is not an allowedness assumption. It follows that
 - for b>=D, NO strict positive comparison possible, even with best conceivable opposite/consumed gains;
 - uniformly A LOG<=D/e, by maximizing b ln(D/b);
 - for r<=p^C with fixed C, D=p^(-1+o(1)), so any retained compensated payer mass b>=p^-c, fixed c<1, rules out a positive comparison;
 - necessary scale for this mechanism to permit positive score at a retained mass b is
       **t ln r > ln b+(1-t)ln(p/4)-t(1+ln3).**  (297.8)
In particular for constant compensated b, r must be at least p^((1-o(1))/t), not merely polynomially many packets.

This specifically closes the attempted compensation route of R296 CP08 for substantial payer masks made out of one or polynomially many old saturated stable witnesses. It does NOT prove that masks of tiny compensated mass b<D cannot improve the original score, or that arbitrary non-stable packets are obstructed. Eta may be extremely small, so the absolute upper bound D/e by itself is not a no-positive-score result. The exact negative region b>=D is unconditional.

## 4. Corrected research target

An all-age mask argument using ordinary m off Y must either employ a genuinely different reference (not rare masks at fixed m), a mask whose internal entropy/rank can overcome (297.7), or a different graph operation. Extremely ancient grade regimes may admit superpolynomial r under AP: q_y<=r K^-1 m_y^(1-s), so r<=L K min_{Y} m_y^(-(B-1)s) suffices for q_y<=L m_y^(1-Bs). One must then genuinely pay the whole union's old ranks, width and fixed-bank sign; (297.8) is necessary, NOT sufficient. No implication to arbitrary fixed H is claimed. NRW OPEN.