# R215 — Rational rank saturation: an alternative hard owner, exact receipts, and an arbitrary-H partial-lift contradiction

STATUS: PROVEN alternative-normalizer reduction and same-owner marked partial-lift theorem, conditional only on the stated true physical input. PARTIAL for overall EH. Unlike R208–214, the finite seed now comes from an actual graph chosen by extremality, not a purported universal small substitution seed. This works for arbitrary fixed H (with H-v EH-certified at the induction step) and bypasses the proved one-step finite-substitution obstruction. The paid physical extraction itself remains OPEN.

Start Dot3 47da6beb8ee8cd5de82457151b2abc8025b3a6e5 (R214); Dot1 08890e18a9039176964d02d492171f9560f5a217, Dot2 c43453b6220523b0ede9be32c18bb6849b61f45c, Astra d4c0d12d4309d9b8499805876e1e39f4c3bd9d59, Grok 02608ab3b22116892de8d1c510f055d47477b3f9 unchanged. No new agents, no Lean.

IMPORTANT: the following RAW rational entropy optimizer is separately selected from hypothetical EH failure; it is NOT R35 LOG or R64 LOGCARD. Neither score nor reference/degree conditions are silently transferred. All final receipts use its own actual selected graph and both original integer prices.

## 1. Exact weighted consequence of an already certified EH target

For graph G, call u,v feasible if they are nonnegative vertex weights satisfying u(S)<=1 on every stable set and v(C)<=1 on every clique. In particular every singleton has u_x,v_x<=1. Put w_x=u_x v_x.

Lemma 215.1. Suppose T has EH exponent delta>0. For every T-free G, every pair of feasible u,v, and every r>=2/delta+2,
    sum_x (u_x v_x)^r <= 1.                            (215.1)

Proof. Let L=1/delta and S_t={x:w_x>=t}, for t>0. Since both individual prices at those vertices are >=t, each stable set and clique in G[S_t] has at most 1/t vertices. The already certified EH property of T (applied to this actual induced subset) implies |S_t|<=t^{-L}. For any subset of vertices whose w-values are all <=a<=1, integrate the level counts:
   sum w_x^r <= int_0^a r t^{r-1} t^{-L} dt
              = [r/(r-L)] a^{r-L} <=2 a^{r-L}.
No independence, atom or rank transfer.

If max w<=1/2, this gives <=2 (1/2)^{r-L}<=1. Otherwise let x attain w_x=1-epsilon>1/2. For every y!=x, if xy is an edge, v_y<=1-v_x<=epsilon, while if it is a nonedge, u_y<=1-u_x<=epsilon. All other products are therefore <=epsilon<1/2. Their r-power sum is <=2 epsilon^{r-L}<=epsilon because r-L>=2. Thus total <=(1-epsilon)^r+epsilon<=1; the case epsilon=0 gives all other products zero directly. QED.

In particular, for a minimum-order hypothetical bad H, every proper induced F=H-o is an EH target. Choose s in (0,1] with 1/s>= max_F(2/delta_F+2). ANY graph with feasible prices and sum (uv)^{1/s}>1 must then contain every such F as an actual induced graph. This deals with the weighted, rather than cardinal, nature of the normalized owner. We have not assumed EH of H itself.

## 2. New original rational optimizer from a hypothetical counterexample

Fix s>0 as above (or any positive s for the normalization part). For a positive integer R allow prices
   u_x=a_x/A, v_x=b_x/B,     1<=A,B<=R,
with positive integer a_x,b_x, feasible as in §1. The denominators may differ but each is common across the graph for its own price. Crucially this is NOT a single fixed-denominator rounding grid: the class is closed under exact restriction normalization of each price.

Use the RAW score
    Z(G,u,v)=sum_x (u_x v_x)^{1/s},
    L_raw(m,u,v)=sum_x m_x log(u_xv_x)+s H(m).
Maximum over all priors m is eta=s log Z, attained at m_x=(u_xv_x)^{1/s}/Z. This follows by the exact identity L_raw=eta-s D(m||m_Gibbs).

Theorem 215.2. If EH(H) fails, then for every s>0 there exist a finite R and a genuine rational owner as follows:
1. choose least n for which an induced-H-free G with the allowed integer prices has Z>1;
2. among these n-vertex H-free graphs admitting Z>1, choose one with the most edges;
3. on this physical G choose a pair of permitted prices maximizing Z; take the actual Gibbs prior m.

Existence: EH failure with exponent s/2 supplies a finite G with W=max(alpha,omega)<n^{s/2}. Take R=W and u=v=1/W on that graph: Z=n W^{-2/s}>1. Once R is fixed there is a least positive order and finite graph/price menus at that order. All prices positive by their permitted definition. A one-vertex graph has Z<=1, so the chosen n>=2.

The actual normalized owner satisfies:

- alpha_u(V)=omega_v(V)=1. Otherwise normalize the corresponding price globally: if alpha_u(V)=A'/A<1, with A' the maximum sum of a_x in a stable set, replacing u_x by a_x/A' is in the allowed price class (A' integer <=A<=R) and strictly increases Z. Same for v and clique max B'. Thus both exact ranks are saturated.
- For every NONEMPTY PROPER U subset V, writing P(U)=alpha_u(U) omega_v(U), one has
      P(U) >= (Z m(U))^s.                            (215.2)
  Proof: replace restricted u by a_x/A_U, where A_U=A alpha_u(U) is the true integer stable rank numerator in G[U]. This remains allowed with denominator <=R; similarly normalize v by its genuine integer clique numerator B_U. Their new Z is exactly Z m(U)/P(U)^{1/s}. By least n this is <=1. There is NO rounding or surrogate rank.
- Removing one vertex without even normalizing gives Z(1-m_x)<=1. Summing over x gives Z<=n/(n-1), so 0<eta<=s/(n-1). Every atom satisfies
      (1/2) R^{-2/s} <= m_x <=1,    m_x/m_y<=R^{2/s},
      n <= 2 R^{2/s}.                               (215.3)
  These follow from u_x,v_x>=1/R, Z<=2, and normalization. In particular every nonempty actual subset has original mass at least (1/2) R^{-2/s}; at this explicitly new scale the old atoms are comparable by a fixed power of R for fixed s. For an existing nonempty legal h-record support under product m, its mass is >=(2^{-1} R^{-2/s})^h and conditioning costs at most 2^h R^{2h/s}. This is a true lower bound only for an ALREADY NONEMPTY physical support; it does not force any required signs or a useful common prefix. Also R need not be polynomial in the R35 scale p or the R64 scale 1/a. No claim of closed Narrow-role width in those optimizers.

This construction preserves exact hereditary weighted product floors, absolute integer slack and actual prices. It trades away the continuous KKT stationarity and explicit radius penalty of the earlier owners. Do not apply their stationarity/degree comparison results automatically. Minimality at fixed R, rather than minimality for arbitrary real weights, is sufficient for (215.2) precisely because scaling by each actual rank retains a common integer denominator <=R.

## 3. Exact global sign saturation on the SAME owner

Theorem 215.3. On the owner §2, EVERY real nonedge xy satisfies at least one of:
(H) There is an actual induced graph H-e in G on h vertices, with the missing edge e of H placed on exactly xy. Thus adding xy alone would create H using this actual witness.
(R) There is an actual clique J subset N(x) intersect N(y), with
   gamma_xy := v_x+v_y+v(J)-1 >= 1/B >=1/R,
   gamma_xy <= min(v_x,v_y).                          (215.4)

Proof. Add only xy. If an induced H appears, it must use both x,y and use the newly added edge (otherwise H was already present); its old actual induced graph gives (H). If there is no H and the SAME prices remain feasible, the modified graph on the same n has the same positive Z, contrary to edge maximality. Stable-set feasibility cannot be harmed by adding an edge, so a violated clique must exist and must include both x,y. All other clique vertices are a real clique J in G complete to both x,y. Its total plus endpoint prices exceeds 1, and all prices share denominator B, so the excess >=1/B. Since J+x and J+y were actual old cliques, each had weight <=1, giving the upper bound. QED.

The complementary construction (choose the fewest edges instead) gives for EVERY edge xy either an actual H+e deletion witness or an overweight stable set witness with original u and integer excess >=1/A. These are separate alternative owners selected from failure, not two extremalities silently imposed on one graph. More generally one can maximize agreement to any fixed preferred sign table among positive n-vertex graphs; for every incorrect bit the corresponding toggle is obstructed by a genuine H witness or the affected old-rank witness. This follows by the same feasible-price comparison (deletion only relaxes clique constraints). A preference table does not guarantee any prescribed pattern occurs on its nonpreferred pairs, so this generalization alone does not close the mixed case.

The important new feature is that these are actual receipts with guaranteed integer slack on ALL pairs of the needed sign, not just pairs with some measured entropy gate. They are valid for the newly selected rational owner, NOT claimed for an arbitrary fixed R35/R64 optimizer.

## 4. A single marked F-core: arbitrary H, only one active side needs duplication

Let F=H-o for any distinguished target vertex o. By §1 in the minimum-bad case, select an actual F-copy I in the owner. Put B0={i in I : corresponding target role is a neighbor of o}. For every nonedge ij inside B0, choose its witness from §3, using H when available, otherwise R. Take the union of I and all H-witness vertices and rank-witness clique vertices as a passive real stock W0. It can contain duplicate labels across different witnesses, but W0 is a SET of original actual vertices; one witness will be used in a conflict case. Rank witness cliques may be very large; no arity bound independent of R is assumed. Their cardinality is <=B<=R since all clique prices are >=1/B. Thus |W0|<=h-1+binom(h-1,2) max(h-2,R), a genuine bound polynomial in R rather than a fixed motif-size assertion.

Theorem 215.4 (partial-lift contradiction). On this SAME actual graph, there is no tuple consisting of a fresh actual apex x and fresh actual donor vertices b_i for i in B0, mutually distinct and outside W0, satisfying all of:
(a) x is adjacent to every b_i and anticomplete to the actual roles j in I\B0.
(b) every b_i has the required actual F-sign to every j in I\B0; for every F-edge ij inside B0, b_i b_j is an actual edge. The b_i b_j bits on F-nonedges are unconstrained.
(c) for EVERY H-witness assigned to a nonedge ij inside B0, b_i and b_j have to each other H-witness vertex z the actual signs respectively of i z and j z in that old witness.
(d) for EVERY rank-witness clique J_{ij} assigned to a nonedge ij inside B0 with original excess gamma_{ij}>0,
    (v_i-v_{b_i}) + (v_j-v_{b_j})
        + v(J_{ij} \ (N(b_i) intersect N(b_j))) < gamma_{ij}.       (215.5)
All rank prices here are the SAME owner v. The two endpoint deficits may be signed; replacing each by its positive part is a sufficient stronger condition. The last term uses the genuine union of missed old clique vertices, charging each at most once in this witness.

Proof. Test the actual b_i b_j bits on F-nonedges inside B0. If none has become an edge, x, the b_i (i in B0) and the original actual roles j of I\B0 induce H by (a),(b), with all distinct vertices. If some such pair becomes an edge and has an H-witness, choose that ONE entire witness with its endpoints replaced by b_i,b_j; all other roles keep their original actual vertices in W0. Condition (c) verifies every sign, including all nonedges, so this yields H.

Otherwise the chosen wrong pair has a rank witness J. Its subset J'=J intersect N(b_i) intersect N(b_j) is a real clique in the same graph with no vertex collision. Since b_i b_j is an actual edge, J'+{b_i,b_j} is a real clique, and its original v weight is at least
    1+gamma_{ij} - [(v_i-v_{b_i})+(v_j-v_{b_j})+v(J\J')] >1.
This violates the original feasibility of v. All cases contradictory. QED.

This is not a full literal duplication of the potentially huge seed W0. Only prescribed positive-neighbor roles of F require mobile b-labels; all auxiliary witnesses can remain in one original passive stock, with NO apex sign requirements on them. Rank witnesses need not preserve every vertex's edge: (215.5) pays actual lost clique weight. It is an exact alternative finite sign-induction mechanism for arbitrary H with integer original receipts generated by global saturation.

## 5. Quantitative single-record interface / old weighted payment

Suppose an actual candidate sublaw P on the tuple in §4 has total mass g>0, with injection, (a), and (b) already guaranteed (or discard their joint bad-event mass once in advance). Define for each H-witness pair a bad-event mass e_{ij} measuring any failed sign in (c), on this original P. For each rank-witness pair define the NONNEGATIVE actual defect
  D_{ij} = (v_i-v_{b_i})_+ + (v_j-v_{b_j})_+
          + v(J_{ij} \ (N(b_i) intersect N(b_j))).
If its expectation under the unnormalized P satisfies
      int D_{ij} dP <= gamma_{ij} e_{ij},              (215.6)
then its violation event D_{ij}>=gamma_{ij} has mass <=e_{ij}. Therefore the single strict inequality
      sum_{ij} e_{ij} < g                             (215.7)
already contradicts the owner by discarding the union of bad records and applying Theorem 215.4 to one surviving real tuple. A stronger, easy-to-state sufficient native receipt is int D_{ij} dP <= e_{ij}/R using (215.4). This gives a polynomial tolerance in the new denominator scale. No multiplication of unrelated marginals. Overlapping witnesses may contribute to several of the finitely many pair bounds, but the union bound accounts for this explicitly rather than counting them as independent gains; within each individual rank witness the charge is the actual union in (215.5).

This interface is useful only if P and the signed/witness relative bounds are actually supplied. In particular nonemptiness alone of the individual b-banks, or even polynomial proper projection caps, does not imply a joint tuple or bounds (215.6). No assertion that current R35 private returns pay the original numerical J from this new scale.

## 6. Integration, obstruction removal and first missing implication

The rational saturated owner is a valid new route from hypothetical EH failure. It retains exact least-order normalized product floors, actual two ranks, an explicit bound on age ratios in its new denominator scale, and global H-or-rank protected signs for every nonedge. This provides a concrete use of full graph extremality which was not present in the mere small-seed substitution route of R208–214. The arbitrary-H finite marked witness part is therefore proved conditional on the paid partial physical lift, without seeking any universal small substitution seed. The rank receipt is strict and has explicit 1/R slack, independent of microscopic reference measures.

But the reset in score is real. It loses the R35/R64 degree-radius objective and continuous stationarity. R may be huge compared with p or 1/a in those owners; (215.3) does not give the needed uniform EH exponent by itself. The witness bank may also be much wider than the active local core, and its foreign signs cannot be assumed from marginal laws. The NEW first missing implication is that every such positive rational saturated owner supplies an actual candidate tuple/law meeting (a),(b),(215.7) and the indicated same-price witness errors, or a direct strict raw-score contradiction otherwise. At present no proof of this implication. A separate route would need to prove a graph-saturation comparison in the original R35/R64 owner while preserving its full radius score (not inferred here).

The older R188/R204 and Dot1 R106 (106.5) remain OPEN. The finite target witness closure now has another rigorous route, relevant to both narrow role widths and cyclic composition, but it does not yet bridge extraction. All three global barriers and full general EH OPEN. Analytic audit checks exact rational normalization, existence from uniform prices, original edge-maximal comparison, integer receipt slack, weighted proper-target lemma, all literal signs and same-owner rank pricing. No new independent worker/Lean.
