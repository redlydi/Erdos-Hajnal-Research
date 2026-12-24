# R56: Original-price direct gate from internal bank incomes

For required sign e use old opposite (consumed) price w, with unit budget on true opposite-homogeneous sets. Given genuine prescribed bank unaries nu_X,nu_Y (probability), let Gamma be maximum actual e-law under unit unary and native pair cap nu_x nu_y/max(w_x,w_y).

## Direct gate (independently audited mask representation)

Put b_i=max(nu_i,w_i), r_i=nu_i/b_i. Draw original independent physical mask with inclusion r. Its true weighted bipartite maximum matching with budgets b equals weighted vertex-cover mincut on selected physical desired sign. Delete that cover; union a maximum w-weight opposite-homogeneous set from EACH actual sampled shore, omitting deleted vertices. Since the residual intershore cut is exactly pure opposite, this is a real opposite-homogeneous set, so sampled matching >=alpha_w(Xsample)+alpha_w(Ysample)-1 (b>=w). For any positive actual rates t_i, the exponential clock minima in the inside sign e graph give expected opposite-homogeneous value
L_B=sum_{i in B} w_i r_i t_i/[t_i+sum_{j in B intersect N_e(i)}r_j t_j].
Indeed conditional on i surviving, its inclusion probability conditional on the other mask is t_i/(t_i+sum surviving-neighbor rates); Jensen gives bound. Section 1 of native-mask paper gives E M<=Gamma. Therefore Gamma>=[L_X+L_Y−1]_+.
With t_i=b_i,
L_B=sum nu_i w_i/[b_i+nu_B(N_e^open(i))].
Write D_B=E_nu[(b_i-w_i+nu_B(N_e(i)))/w_i]. Jensen yields
Gamma >=[(1-D_X D_Y)/((1+D_X)(1+D_Y))]_+.
This is a fixed-bank UNIT native certificate, not raw matching and not an independent use of rank across different owners.

Can activate both intensities by T>=1 replacing nu by T nu, then divide the output by T² (valid for all original caps). Thus
Gamma>=T^-2 [sum_{B=X,Y} E_nu w_i/(max(nu_i,w_i/T)+nu_B(N_e(i)))−1]_+.
Let A_B=E_nu[(nu_i+nu_B(N_e(i)))/w_i]. This is at least T^-2[1/(A_X+1/T)+1/(A_Y+1/T)−1]_+. If both A_B<=2−delta with 0<delta<=1, T=4/delta gives >=c delta³, so polynomial deficit yields a genuine polynomial direct law. This condition is not established for arbitrary fixed banks; internal density debt can be large. The proof uses only original prices, real masks, true cap conversion, and the original homogeneous union, not the global H-free assumption.

## Sharp edit-price receipt, no grade ratio

Let a *genuinely permitted* H-free comparison delete actual positive conflicts M subset X×Y, keeping all other labels/signs, and reoptimize stable log prices u' on the new graph at same old m. Let Pi' be real saturated new stable packet law, inclusion m_i/u'_i. For every drawn I, its original positive conflicts are entirely in actual bipartite M[I]. Choose minimum u'-weighted actual vertex cover C, j=u'(C)<=1/2 (one of the two shore sets covers). Weighted König gives a real original edge matching flow of mass j with vertex budgets u'. Set inclusion targets k_i=j on C, 1-j on I\C. Each actual original edge xy in I has k_x+k_y<=1. Draw U uniform[0,1], retain x in X if U<k_x, y in Y if U>1-k_y; exterior vertices have no original conflict inside I and can be thinned to k_i independently. Thus an actual ORIGINAL stable set, not a nominal edit set. For j=0 retain all. Let K_i=E[k_i|i in I]; resulting original feasible inequality sum m_i (u_i/u'_i)K_i<=1. Jensen twice gives
−Gamma'_u=E_m log(u/u') <=−E_m log K_i <= E_{Pi'} sum_{i in I}u'_i log(1/k_i)=E h_2(j)<=h_2(J),
J=E j. The averaged actual matched edges have unaries <=old m because Pi' inclusion is exact. No comparable endpoint price or age required. Any required log-price decrease L>0 forces J>=h_2^{-1}(L) on [0,1/2], in particular polynomial when L polynomial. Not a statement about old native cap, nor that negative price loss necessarily occurs (canonical safe edit conditions still need proof). For complement edit swap signs.

If the actual receiver-shore part K=I intersect Y of the new packet has measured low information, this true matched-edge sublaw can be clipped to old native. Pi'_K{y in K}=m_y/u'_y; old feasibility gives sum_Y m_y u_y/u'_y<=1. In sector with y carrying largest OLD consumed price, compare law j_{XK} to m_X Pi'_K by common sublaw overlap O=sum min(j,m_X Pi'_K). Then edge cap after clipping is <=m_xm_y/u'_y; second clipping by u_y/u'_y costs at most one integrated over j (unary<=m). Standard two-stage throttle/Jensen gives native mass >=O²/(O+1). The other sector symmetric. Small D(P_XK||m_X Pi'_K) controls O; cannot assert it automatically from old rank or from independent endpoint marginals. On prescribed unaries trim labels where nu_z<epsilon m_z (mass loss <=epsilon per shore), then scale by epsilon² to inherit their caps.

## Safe radius-only escape test (separate from price receipt)
On an actual d-regular graph with uniform prior, 2d<=n−1, d>1, constant old uv, safe deletion of a nonempty actual edge set, touched endpoints U, old prices still feasible: a strictly better comparison by changing ONLY prior exists iff there is NO true nonnegative row mixture lambda supported on untouched V\U with A lambda=(d/n)1 and sum lambda=1. If backup exists it lower-bounds sparse radius for every q and original complement row average lower-bounds the dense radius; entropy max uniform. Otherwise strict separation of the true untouched rows yields centered h with every untouched (Ah)_i<0; small q=(1+epsilon h)/n lowers those rows linearly and discrete deletions give slack for touched rows; singleton/dense conditions hold. Entropy loss is quadratic. This is a regular old-price criterion, not full reoptimization. R56 canonical cofiber model supplies backup; R134 invertible kernel fails backup and admits actual escape.

## Scope
New gate pays direct pairs whenever original internal price incomes exceed threshold. Edit receipt converts quantified required loss to one common true matching witness; exterior info still unpaid. Arbitrary H/fixed banks neither force low internal debt nor safe graph edits nor low receiver-shore information. No full closure.
