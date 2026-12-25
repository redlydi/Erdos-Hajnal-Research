# R82 CP12 — stronger genuine native splitter threshold with directed repair

Status: PROVEN under disjoint, sufficiently diffuse old-conditional stocks; absolute Hall deficit arbitrarily small. R35 LOG only. Dependencies CP07 d2c29f30e01309e1f10505b040793bf1f17031a2 and CP09 3a2f21cb369ae1bbd09cdd492f76edeb51000943; old price Nash and Dot1 R93 CP05 local debt.

Let A_i be the CP07 disjoint stocks, q_i=m(A_i)<=1/p, nu_i=m|A_i/q_i, with the same local debt margin after constant-relative trims. For y outside A_i put a_i^b(y)=sum_{x in A_i,bit(x,y)=b} nu_i(x)(1/u_x+1/v_x). For fixed epsilon>0 let Z_i be the genuine exterior y on which BOTH a_i^b(y)>=epsilon q_i. Then for any fixed delta>0, choosing epsilon sufficiently small depending on delta, and sufficiently late hard R35 parameters, there is a tag-tester law Q on these Z_i with row<=q_i, column<=sigma=m+(lambda m+pi)/a, mass >=sum q_i-delta-o(1). Here a=D0/xi as CP07. No grade comparability or tester price factor is needed.

## All cuts and directed label deletion

For a cut F remove D=union_{i in F} Z_i; retain residual source cells of mass q_i'>=delta0 q_i. Put nu_i'=m_Ci. All exterior y to a retained cell C_i have original source minority a_i' <=epsilon q_i/delta0; the sum over retained i is <=epsilon/delta0, even for arbitrarily many ancient cells. Complete partition of retained U with singleton exterior labels (minority error zero). Sample each genuine representative z_i independently proportional to nu_i'(1/u+1/v). Define for y in cell j

R_y = sum_{i!=j} sum_{x in C_i} nu_i'(x)(1/u_x+1/v_x) 1[bit(x,y)!=bit(z_i,y)].

Expected R_y <= 2epsilon/delta0: for two independent draws under the tilted distribution the weighted mismatch is 2AB/(A+B)<=2min(A,B). The same holds conditional on z_j for R_{z_j}. For a fixed tau>0 remove actual labels with R_y>tau and the entire cells whose reps fail R_{z_j}<=tau. Expected old mass of these removals <=4epsilon/(delta0 tau). Choose one actual outcome with at most this bound (or twice for slack). Drop cells retaining less than delta1=1/2 of their mass, costing at most twice already removed mass. Untagged singletons remain unless they failed the label test. Total extra deleted mass g<=16epsilon/(delta0 tau). The reps stay in retained cells, and all remaining risks, using trimmed nu_i'', are <=tau/delta1.

Use actual representative quotient. Largest atom in old units <=1/p, and sparse OPEN row error <=q_max sum_i nu_i'(mismatch)<=tau/p: each term in old mass uses q_i'<=1/p. Retained old total w gives y_Q<=(1+tau)/(pw).

For either rank, choose local feasible prices with floor gamma times old prices and actual independent local packet draws as CP07. For an actual quotient homogeneous witness, a forbidden cross pair x in i,y in j has either bit(x,y)!=bit(z_i,y) or bit(z_i,y)!=bit(z_i,z_j). Delete RECEIVER y for the first kind, receiver x for the second. Conditional on x being selected and on the quotient witness, probability x is charged by any selected other packet is at most (R_x+R_{z_i})/(gamma delta1)<=2tau/(gamma delta1). This uses the genuine packet inclusion ceiling nu_j''/(gamma old price) and independent draws across different cells conditional on the quotient witness. It is a pointwise relative inclusion bound, not an inverse-price bound on the receiver. Singletons identical. It gives feasible original-price quotient witness expectations scaled by 1-2tau/(gamma delta1), both ranks separately. Consequently the same Euler/entropy quotient comparison as CP07 gives

D0 Qret <= s m(D)+xi pi(D)+s g+xi pi(extra deleted)+O(gamma+tau/(gamma delta1)+xi log(1+tau)),

where Qret>= (1-delta0) W_F -m(D intersect union F)-g (if no source survives this lower bound suffices). Constants can be fixed: delta0=delta/10, delta1=1/2, gamma=1/100, tau=gamma delta1/100, epsilon sufficiently small that g<=delta/10. In hard regime D0~d/lambda -> infinity and a=D0/xi -> infinity, total extra price divided by D0 is o(1) since pi is a probability. Thus sigma(D)>=W_F-delta-o(1) for every cut. Weighted Hall proves the asserted total additive deficit. This does NOT assert relative error on each arbitrarily tiny cut.

## Actual attached native wings

For each retained (i,y), choose independently two actual wing donors with distributions proportional to nu_i(x)(1/u_x+1/v_x) on the opposite sign wings. If nu_i<=p^A m^(1-gs) and each donor atom obeys original price floor min(u,v)>=K m^s, then each conditional donor probability <=2p^A m_x^(1-(g+1)s)/(K epsilon q_i). Because nu_i=m_x/q_i, its old conditional atom cap implies 1/q_i<=p^A m_x^(-gs) on every source label. Hence

    donor conditional <= 2 p^(2A)/(K epsilon) m_x^(1-(2g+1)s).

Both donors on the same true tester, actual signs opposite and labels distinct. The cap is independent of tester age. Tester conditional is at most sigma_y/q_i (up to a fixed row normalization); if 1/q_i<=p^B m_y^(-Cs) this too is an atom-power cap. If not, it gives an explicit ancient-source/coarser-tester age difference; it does not by itself close an age cycle because testers may be foreign.

This theorem improves the genuine splitter threshold and eliminates grade dependence even on ancient source cells. It does not force any prescribed other receiver bank or a cyclic return. Same-history all-face control additionally needs CP09/10's measured history hypothesis; it cannot be deduced from unary caps.
