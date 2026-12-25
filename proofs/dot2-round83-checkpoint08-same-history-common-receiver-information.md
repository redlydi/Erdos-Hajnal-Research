# R83 CP08 — same-history common receiver criterion, actual context contraction and original information cost

Status: PROVEN conditional structural criterion. R35 LOG only. Uses CP12 directed relative repair from R82 93017344eab6cd5e2896525cbca160c4941e55ea, CP07 fixed target old reference comparison 8fcff161183e87e07e6be93eaff9453a5d976cc6. It supplies multiple simultaneous actual mixed contacts on the SAME fixed history when its real coverage and information debt are paid; it does not assert arbitrary fixed-bank coverage.

Let H0 be an actual finite history random variable with probabilities a_h and actual reference probabilities rho_h on U_h, satisfying sum_h a_h rho_h=m. Define R_h=max(1/p,max rho_h atom,max_{y in V}rho_h(N(y))) in the original sparse red sign. B_h= -[sH(rho_h)+E_{rho_h}log uv-xi log R_h] (>=0 on proper U_h, >=-eta in general). Let ell_{h,x}=s log1/rho_h(x)+log(u_xv_x)-xi log R_h, C_h(E)=sum_{x in E}rho_h(x)(ell_{h,x}^++t)/D0, sigma_h=rho_h+C_h.

For each history h and group j=1,...,k, a fixed finite collection of disjoint true stocks A_{hji} subset U_h, each rho_h mass q_i<=R_h, covers all but a_hj of rho_h. Assume measured original local debt for actual rho_h conditionals on each stock after two constant-relative trims (CP05). No assumption that stocks from DIFFERENT groups coincide; explicitly measured coverage. Define Z_{hji} exterior to original A with both signs' native inventory sum_{x in A,bit(x,y)=b}(rho_h(x)/q_i)(1/u_x+1/v_x)>=epsilon q_i. Group D_{hj}=union_i Z_{hji}; D_h=intersection_j D_{hj} (inside U_h). Membership in D_h means same actual y hits at least one real original stock per group, not same unrelated tag.

Claim with fixed k and any desired small delta>0, choose constant thresholds as CP12 so

rho_h(D_h)+C_h(D_h) >= 1 - sum_j a_hj - delta
       - [B_h + eta + t log(k+1)+C_h^{err} D0]/D0,

where C_h^{err} can be bounded uniformly by actual extra reference deletion cost O(kappa_h g_h + s g_h log1/g_h)/D0 plus O((gamma+tau/gamma+xi log(1+tau))/D0). Here g_h is explicitly O_k(epsilon/(delta0 tau)), kappa_h<=2+t+eta+xi p as CP07, delta0 small relative delta/k. With polynomial-small epsilon relative p, g_h expenses o(1) universally. Consequently averaging gives lower bound near1 minus sum of measured coverage deficits, prescribed delta, and the original channel information cost

 [s I(H0;X)+xi E_h log(p R_h)]/D0 = (s²/(d xi)) I(H0;X)+(s/d)E log(p R_h).

No LOGCARD transfer and no independent tester redraw.

## Proof per original history (fix h)

On actual U_h minus D_h assign each true y to one failed group j with y notin D_{hj}. This is a true context partition C_j. For group j intersect each of its ORIGINAL disjoint stocks with C_j. Ignore contracted claims on cells of mass <delta0 q_i (sum loss in j<=delta0), uncovered points of total over contexts <=sum a_hj. For every retained cell and every exterior actual y inside its own context, y is outside that original A_i (otherwise y was in the residual same cell). It is not in original Z, so its physical minority normalized native inventory in that cell <=epsilon q_i/delta0. Sum over retained stocks <=epsilon/delta0 within context. CP12 directed relative deletion proof applies with actual reference rho_h restricted to each context, retaining a genuine rep per cell, deleting actual bad rows and bad-rep cells, dropping half-shrunk cells as necessary. Expected cleanup old REFERENCE mass <=O(epsilon/(delta0 tau)) each, no tag count. Under the tilted representative law the genuine normalized mismatch risk <=tau/delta1 after cleanup. For every actual exterior or rep row the inflation in reference units <=tau R_h, since each cell mass<=R_h. Actual quotient radius <=(1+tau)R_h/w_j where w_j is retained reference mass of context. Original price packet inclusion available; directed deletion conditional on a selected physical label eliminates it with probability <=2tau/(gamma delta1). As in CP12 this pays both old ranks with no inverse age or receiver price. No cross-context edits, each Q_j genuine induced representatives in context.

Using exact reference entropy chain (CP07) in each context and CP05 local debt, with b_j total retained contracted reference mass,

w_j L(Q_j)>=sum_{x in retained C_j}rho_h(x)ell_{h,x}+t w_j log w_j+D0 b_j
             -O(w_j[gamma+tau/(gamma delta1)+xi log(1+tau)]).

For any actual proper Q_j score<=0, and even if Q_j is whole owner score<=eta. Sum over disjoint retained contexts. Entropy penalty -sum w_j log w_j<=log(k+1), include missing mass as one more outcome. Exact sum rho_h ell=-B_h. Deleted D_h and actual extra cleanup E_h cost at most D0[C_h(D_h)+C_h(E_h)]. Mass captured sum b_j>=1-rho_h(D_h)-sum a_hj-k delta0-O(g_h). Rearranging yields claim. Extra row and repr errors are bounded using original Euler (as CP07) with R_h>=1/p, rho_h replacing m. Choose uniform polynomial thinning epsilon small enough that p g_h negligible. This proof partitions the actual carrier per history; it does not claim existence of a single common physical context for distinct histories simultaneously.

## Exact information accounting

Since sum a_h rho_h=m, averaging original Euler gives

sum_h a_h B_h = s I(H0;X)+xi E log(pR_h)-eta.

Also ell_{h,x}^+ <= eta+xi p theta_x +s log(m_x/rho_h(x))_+ since R_h>=1/p and all remaining negative terms discarded. The positive log term integrated against rho_h <=1/e (log-sum on labels rho<m); mixture activity E_{h,x} p theta_x=1. Hence E C_h(U_h)<=[eta+xi+s/e+t]/D0. It is not necessary to bound activity on every ancient atom. The averaged eta terms cancel or are negligible by old proper comparison.

Thus a true SAME-history law sampling (h,y) from a_h rho_h and retaining y∈D_h has mass bounded below as stated; attach actual two native wings for each of the k groups after fixing the same y and picking any eligible literal original stock in that group. Their individual caps follow only if measured conditional stock caps/threshold inventory allow them; never multiply separately found receiver laws.

## Limit

Average information bound may be large in hard s log p≫1, and arbitrary pinned private-wing stocks do NOT cover the same U_h in each group. This criterion does not establish those premises. For same-history role systems with substantial common reference coverage and low channel debt, it is a genuine common receiver theorem. For arbitrary fixed other banks, exact initial coverage and low information remain the obstruction. No claim of arbitrary H extension or complete cyclic consistency.
