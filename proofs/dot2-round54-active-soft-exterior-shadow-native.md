# R54 — Active soft exterior shadows and direct old native capacity

**PROVEN conditional receipt; universal two-bank gate OPEN.** R54 exterior worker's new same-owner packet completion route avoids assuming a common old conditioned exterior packet. The coordinator extends the soft mask to an active-field clipped Gibbs optimizer. All objects are real; no missing edge is converted from a path.

## Actual matching and completion after activation
Fix sign e (positive means conflict for stable weights w=u; negative means conflict for clique weights w=v). Other original price o is the opposite rank. Original optimizer assumptions as R130: m probability, eta>0, y=1/p sparse radius, stationary field R>=0, E_mR=1, pi=m R, t=s+xi, proper comparisons <=0 and full <=eta. Let X,Y prescribed disjoint actual banks, sigma,tau actual priors there, and n the maximum old native sublaw mass on e-pairs X×Y with unaries <=sigma,tau and arc cap sigma_x tau_z/max(w_x,w_z).

Take any randomized actual w-homogeneous packets A⊂X,B⊂Y. They need not be independent provided for some C>=1
   w_x Pr(x in A)<=C sigma_x, w_z Pr(z in B)<=C tau_z,
   Pr(x in A,z in B)<=C sigma_x tau_z/(w_x w_z).
For independent packets with caps C_A,C_B use C=max(1,C_A,C_B,C_A C_B). These are measured inclusion hypotheses; not assumed from separate weak target marginals.

For each realization let d(A,B) be maximum weighted bipartite matching flow on ACTUAL e-conflicts between A,B with endpoint capacities the old w_x,w_z. By finite max-flow min-cut it equals min old weight of a real conflict vertex cover. Removing an optimal cover restores no conflict between the two homogeneous packets. Each arc flow<=min(w_x,w_z), thus expected flow scaled by C respects the actual native unaries and entry cap. Therefore
   C n >= E d(A,B).                                      (54.S1)

For each real vertex z define the soft shadow
   l_A(z)=min(1,sum_{x in A∩N_e[z]} min(w_x,w_z)/w_z),
   l_B(z)=min(1,sum_{x in B∩N_e[z]} min(w_x,w_z)/w_z),
   l(z)=min(1,l_A(z)+l_B(z)).
Here N_e[z] includes z itself, even though conflict sign is on distinct vertices. Equality is a tagged collision, not a fictional loop of G. Choose ANY real homogeneous exterior packet I, after observing A,B, even if it overlaps the banks. To repair I versus A∪B, for every z in I either delete its I tag (cost w_z), or delete all conflicting cheaper A/B tags if their summed min cost <w_z. Thus loss never exceeds sum_{z in I} w_z l(z). Repeated deletions only decrease cost; A/B conflicts paid separately by their genuine minimum cover d(A,B). The surviving union is a real homogeneous set, each physical label occurs once. Original feasibility gives
   d(A,B) >= w(A)+w(B)+alpha_{w(1-l)}(V)-1.               (54.S2)
Here alpha is the capacity in the same w-sign, using original labels and scaled old price w_z(1-l(z)); choose I maximizing that actual linear weight AFTER A,B. This is not a new optimum transferred to original graph. The coarse closed-shadow alternative is obtained by l=1 on the union of closed conflict sets, zero elsewhere; it is weaker than the stated l.

## Strong same-owner active/Gibbs comparison
Take ANY measurable h_z in [0,1] with h_z=0 if l(z)=1, and positive r=sum m_z h_z. Actual support T={h_z>0}, trial prior q=m h/r, radius y_T(q)<=y/r (both original atoms and actual selected-sign rows inherited). Let alpha=alpha_{w(1-l)}(V)>0 and g_o(z)=-log max{o(J): z in J⊂T, J actual o-homogeneous}. Actual feasible trial weights on T are w'_z=w_z(1-l(z))/alpha and o'_z=o_z exp(g_o(z)); the second feasible by rank-through-label as R130. Substitute exact original stationarity and score comparisons to obtain
   r log alpha >= r eta 1{T proper}
       + t r log r
       + sum_z m_z h_z [log(1-l(z)) - s log h_z + xi(R_z-1)]
       + sum_{z in T} m_z h_z g_o(z).                      (54.S3)
Terms with h=0 are zero. Derivation: score trial >= eta + xi(E_q R-1) -s D(q||m) + E_q log(1-l) -log alpha + E_q g_o +xi log r. Use D(q||m)=E_q log h-log r. Proper score <=0 rather than <=eta adds eta precisely when T proper.

Combining log alpha <=alpha-1 with (54.S2), since r<=1 and d>=0,
   d(A,B)>= [ r(w(A)+w(B)) + RHS(54.S3) ]_+.             (54.S4)
Use zero at r=0. Thus any adaptive real choice h yields one lower receipt of direct native through (54.S1), with no division by small support width. In (54.S3), dropping the nonnegative g_o term and eta rebate gives an efficiently characterized best h for each fixed r: put
   k_z=(1-l(z))^(1/s) exp[xi(R_z-1)/s] for l<1, else 0.
The strict concave objective sum m_z h_z (s log k_z-s log h_z), at fixed r and 0<=h<=1, is maximized by
   h_z=min(1,c k_z)
for c chosen so sum m h=r (0<r<sum_{l<1}m; endpoint available by limit). Standard finite KKT or supporting tangents proves this identity including saturated coordinates. After choosing h one may restore the actual g_o and proper rebate. Maximize over r if beneficial. This exploits actual old active field rather than a fixed hard deletion.

The exterior worker's simpler universal soft choice h=(1-l)^(1/s) makes the local log terms cancel exactly. Put f=1-r, d_pi=sum pi_z(1-h_z), G_opp=sum_{h>0} m_z h_z g_o(z). Then explicit receipt is
   r d(A,B) >= r(w(A)+w(B)) + r eta 1{T proper}
        + t[f+r log r] + G_opp - s f - xi d_pi.          (54.S5)
Zero-mass r=0 gives RHS=0 (s+xi=t). In particular no need to divide by r before averaging; this formula includes both actual rank payments and one old active debit. Fractional shadow rebate: delta(l)=1-(1-l)_+^(1/s) concave increasing with delta(0)=0 (s<=1), hence delta(l_A)+delta(l_B)-delta(l) >=0 pointwise. It measures actual overlap of blocked old mass, even if both loads unsaturated near s.

## Explicit hard-shadow overlap decomposition
For the coarse mask h=1_{V\F}, F=F_A∪F_B actual closed conflict sets, define b(F)=s m(F)+xi pi(F), f=m(F). Let beta_A=b(F_A)-(1-m(F_A))w(A) and similarly beta_B. These are nonnegative by the single-packet (54.S5) with empty B and d=0 (all other terms there are nonnegative). Direct algebra gives
   (1-f)(w(A)+w(B))-b(F)
     =b(F_A∩F_B)-beta_A-beta_B
      -w(A)m(F_B\F_A)-w(B)m(F_A\F_B).
All overlapped original active/rank tariff is charged once. For independently sampled A,B, expected first term is literally sum_z (s m_z+xi pi_z)Pr(z∈F_A)Pr(z∈F_B); no assumption of independent physical edges. If overlap exceeds the two measured slacks and wrong-stock charges (with further positive convex-complement and opposite-price receipts), then (54.S1,S5) gives strictly positive direct native on the specified X,Y.

## More general activated relaxation
A,B may instead be arbitrary actual activation stocks with the same inclusion caps. Let M(A,B) be max original w(K) over real K whose ONLY e-conflicting pairs belong to A×B. Then M>=1 by original saturation, and d(A,B)>=M-1 by deleting an optimal actual cover of those activated arcs. Therefore E(M-1)<=C n. This provides a direct necessary old-rank sensitivity test for affordable partial nominal relaxation; no graph is actually edited and no common exterior projection assumption. It does not bound the fully reoptimized R53 nominal log-price loss: that loss can originate in rare activation or exterior information.

## Remaining implication
No proof that fixed H and the positive hard singleton constraints force sufficient measured overlap of these actual shadows on arbitrary prescribed banks. In the hard low-income regime even the best clipped Gibbs score can remain unproved positive. This is a new quantified direct native certificate, not an unconditional placement theorem.

## Row-aware refinement and finite convex certificate
For any h in (54.S3) retain the measured H_row=p times the largest raw attenuated mass of an actual atom or selected-sign open row centered on T. Then y_T(q)<=H_row/(pr), so add the nonnegative term -xi r log H_row to (54.S3) and (54.S5). The actual row set, not a surrogate average, defines H_row. A convenient conservative optimization uses ALL original rows, including centers deleted by h: fix r and row ceiling H in (0,1] and require sum_{z in row}m_z h_z<=H/p for every actual row and atom. Then solve the finite concave program maximizing
    sum_z m_z h_z [log(1-l_z)+xi(R_z-1)-s log h_z]
over 0<=h<=1, h=0 where l=1, sum m h=r and those true linear inequalities. At a strictly feasible choice of r,H its dual takes row multipliers lambda_j>=0 and one mass multiplier; a maximizing h has coordinate form
    h_z=min(1,c k_z exp[-sum_{j:z in row_j}lambda_j/s]).
The multipliers are for real old rows, not independent receiver prices. This is obtained by maximizing each separable concave summand with the linear constraints dualized. Boundary optima can be approached by finite feasible perturbations, or the primal program used directly without a dual existence claim. Insert its measured feasible value plus -xi r log H in (54.S4). The opposite-price upgrade can still be obtained on the resulting actual support. This refinement pays the actual radius improvement (e.g. uniform attenuation no longer loses xi log r unnecessarily) but does not show strict positivity for every fixed bank.
